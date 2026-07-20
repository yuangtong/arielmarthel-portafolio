import { chromium } from "playwright"
import sharp from "sharp"
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises"
import path from "node:path"
import process from "node:process"

const profileHandle = "arielmartel__"
const profileUrl = `https://www.instagram.com/${profileHandle}/`
const projectRoot = process.cwd()
const sessionDir = path.join(projectRoot, ".instagram-session")
const outputDir = path.join(projectRoot, "public", "gallery", "instagram")
const stagingDir = path.join(projectRoot, "public", "gallery", ".instagram-staging")
const manifestPath = path.join(projectRoot, "data", "instagram.json")
const manifestTempPath = `${manifestPath}.tmp`
const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

async function hasInstagramSession(context) {
  const cookies = await context.cookies("https://www.instagram.com")
  return cookies.some((cookie) => cookie.name === "sessionid" && cookie.value)
}

async function waitForAuthenticatedSession(page, context) {
  await page.goto(profileUrl, { waitUntil: "domcontentloaded", timeout: 60_000 })
  await wait(2_000)

  if (await hasInstagramSession(context)) return

  console.log("\nInstagram requiere acceso. Inicia sesión en la ventana abierta.")
  console.log("El importador continuará automáticamente cuando detecte una sesión válida.\n")

  const deadline = Date.now() + 10 * 60_000
  while (Date.now() < deadline) {
    if (await hasInstagramSession(context)) return
    await wait(2_000)
  }

  throw new Error("No se detectó una sesión válida dentro de 10 minutos.")
}

async function fetchFeed(request) {
  const items = []
  const seenIds = new Set()
  let nextMaxId = null
  let pageNumber = 1

  do {
    const url = new URL(`https://www.instagram.com/api/v1/feed/user/${profileHandle}/username/`)
    url.searchParams.set("count", "50")
    if (nextMaxId) url.searchParams.set("max_id", nextMaxId)

    const response = await request.get(url.toString(), {
      headers: {
        "X-IG-App-ID": "936619743392459",
        "X-ASBD-ID": "129477",
        Referer: profileUrl,
      },
      timeout: 60_000,
    })

    if (!response.ok()) throw new Error(`Instagram respondió HTTP ${response.status()} al consultar el perfil.`)

    const payload = await response.json()
    for (const item of payload.items ?? []) {
      if (!seenIds.has(item.id)) {
        seenIds.add(item.id)
        items.push(item)
      }
    }

    console.log(`Página ${pageNumber}: ${items.length} publicaciones descubiertas.`)
    nextMaxId = payload.more_available ? payload.next_max_id : null
    pageNumber += 1
    if (nextMaxId) await wait(1_000)
  } while (nextMaxId)

  return items
}

function largestImage(media) {
  return [...(media.image_versions2?.candidates ?? [])]
    .filter((candidate) => candidate.url && candidate.width && candidate.height)
    .sort((a, b) => b.width * b.height - a.width * a.height)[0] ?? null
}

function extractPost(item) {
  const shortcode = item.code
  const post = {
    shortcode,
    caption: item.caption?.text?.trim() ?? "",
    publishedAt: item.taken_at ? new Date(item.taken_at * 1_000).toISOString() : "",
    permalink: `https://www.instagram.com/p/${shortcode}/`,
    images: [],
    videoSlides: 0,
  }

  if (item.media_type === 1) {
    const image = largestImage(item)
    if (image) post.images.push({ src: image.url, width: image.width, height: image.height, slideIndex: 0 })
    return post
  }

  if (item.media_type !== 8) return post

  for (const [slideIndex, slide] of (item.carousel_media ?? []).entries()) {
    if (slide.media_type !== 1) {
      post.videoSlides += 1
      continue
    }

    const image = largestImage(slide)
    if (image) post.images.push({ src: image.url, width: image.width, height: image.height, slideIndex })
  }

  return post
}

async function downloadImage(request, post, image) {
  const response = await request.get(image.src, {
    headers: { Referer: post.permalink },
    timeout: 60_000,
  })

  if (!response.ok()) throw new Error(`HTTP ${response.status()} al descargar imagen`)

  const contentType = response.headers()["content-type"] ?? ""
  if (!contentType.startsWith("image/")) throw new Error(`Tipo de contenido inesperado: ${contentType}`)

  const filename = `${post.shortcode}-${String(image.slideIndex + 1).padStart(2, "0")}.webp`
  await sharp(await response.body())
    .rotate()
    .resize({ width: 1_800, height: 1_800, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82, effort: 4 })
    .toFile(path.join(stagingDir, filename))

  return {
    id: `${post.shortcode}-${image.slideIndex + 1}`,
    src: `/gallery/instagram/${filename}`,
    caption: post.caption,
    publishedAt: post.publishedAt,
    permalink: post.permalink,
    postShortcode: post.shortcode,
    slideIndex: image.slideIndex,
    width: image.width,
    height: image.height,
  }
}

async function replaceOutput(manifest) {
  await mkdir(path.dirname(manifestPath), { recursive: true })
  await writeFile(manifestTempPath, `${JSON.stringify(manifest, null, 2)}\n`)
  await rm(outputDir, { recursive: true, force: true })
  await rename(stagingDir, outputDir)
  await rename(manifestTempPath, manifestPath)
}

async function main() {
  await mkdir(sessionDir, { recursive: true })
  await rm(stagingDir, { recursive: true, force: true })
  await mkdir(stagingDir, { recursive: true })

  const context = await chromium.launchPersistentContext(sessionDir, {
    channel: process.env.INSTAGRAM_BROWSER_CHANNEL || "chrome",
    headless: false,
    viewport: null,
    args: ["--start-maximized"],
  })

  const page = context.pages()[0] ?? (await context.newPage())
  const failures = []
  const manifest = []
  let reelCount = 0
  let videoSlideCount = 0
  let imagePostCount = 0

  try {
    await waitForAuthenticatedSession(page, context)
    const discovered = await fetchFeed(context.request)

    console.log(`Procesando ${discovered.length} publicaciones; los medios de video se omitirán.`)

    for (const [index, item] of discovered.entries()) {
      const url = `https://www.instagram.com/${item.product_type === "clips" ? "reel" : "p"}/${item.code}/`
      console.log(`[${index + 1}/${discovered.length}] ${url}`)

      if (item.product_type === "clips" || item.media_type === 2) {
        reelCount += item.product_type === "clips" ? 1 : 0
        videoSlideCount += item.product_type === "clips" ? 0 : 1
        continue
      }

      try {
        const post = extractPost(item)
        videoSlideCount += post.videoSlides

        if (post.images.length === 0) {
          console.log("  Sin imágenes descargables; publicación omitida.")
          continue
        }

        imagePostCount += 1
        for (const image of post.images) {
          manifest.push(await downloadImage(context.request, post, image))
        }
      } catch (error) {
        failures.push({ url, error: error instanceof Error ? error.message : String(error) })
        console.error(`  Error: ${failures.at(-1).error}`)
      }

      await wait(500)
    }

    if (failures.length > 0) {
      throw new Error(`${failures.length} publicaciones fallaron; se conserva el manifiesto anterior.`)
    }

    manifest.sort((a, b) => {
      const dateDifference = Date.parse(b.publishedAt || "0") - Date.parse(a.publishedAt || "0")
      return dateDifference || a.slideIndex - b.slideIndex
    })

    if (manifest.length === 0) throw new Error("No se extrajo ninguna imagen; se conserva el manifiesto anterior.")

    await replaceOutput(manifest)
    console.log("\nImportación completada.")
    console.log(`Publicaciones con imágenes: ${imagePostCount}`)
    console.log(`Imágenes: ${manifest.length}`)
    console.log(`Reels omitidos: ${reelCount}`)
    console.log(`Slides de video omitidos: ${videoSlideCount}`)
  } finally {
    await context.close()
    await rm(stagingDir, { recursive: true, force: true })
    await rm(manifestTempPath, { force: true })
  }
}

main().catch(async (error) => {
  console.error(`\nImportación cancelada: ${error instanceof Error ? error.message : String(error)}`)
  try {
    const previous = JSON.parse(await readFile(manifestPath, "utf8"))
    console.error(`El manifiesto anterior conserva ${previous.length} imágenes.`)
  } catch {
    console.error("No existe un manifiesto anterior válido.")
  }
  process.exitCode = 1
})
