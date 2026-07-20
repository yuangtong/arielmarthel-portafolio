import instagramPhotos from "@/data/instagram.json"

type ImportedPhoto = {
  id: string
  src: string
  caption: string
  publishedAt: string
  permalink: string
  postShortcode: string
  slideIndex: number
  width: number
  height: number
}

export type Photo = ImportedPhoto & {
  /** aspect ratio hint for masonry layout */
  orientation: "portrait" | "landscape"
}

const importedPhotos = instagramPhotos as ImportedPhoto[]

export const photos: Photo[] = importedPhotos.map((photo) => ({
  ...photo,
  orientation: photo.height > photo.width ? "portrait" : "landscape",
}))

const years = photos
  .map((photo) => new Date(photo.publishedAt).getUTCFullYear())
  .filter((year) => Number.isFinite(year))

export const photoPeriod = years.length
  ? `${Math.min(...years)} — ${Math.max(...years)}`
  : "Instagram"

export function photoAlt(photo: Photo) {
  const caption = photo.caption.replace(/\s+/g, " ").trim()
  return caption ? caption.slice(0, 160) : "Photograph by Ariel Martel"
}
