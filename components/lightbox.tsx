"use client"

import { useCallback, useEffect } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react"
import { photoAlt, type Photo } from "@/lib/photos"
import { useLanguage } from "@/lib/i18n"

function formatDate(value: string, lang: "en" | "es") {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "Instagram"
  return new Intl.DateTimeFormat(lang === "es" ? "es-PE" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date)
}

type LightboxProps = {
  photos: Photo[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export function Lightbox({ photos, index, onClose, onNavigate }: LightboxProps) {
  const photo = photos[index]
  const { lang } = useLanguage()

  const goPrev = useCallback(() => {
    onNavigate((index - 1 + photos.length) % photos.length)
  }, [index, photos.length, onNavigate])

  const goNext = useCallback(() => {
    onNavigate((index + 1) % photos.length)
  }, [index, photos.length, onNavigate])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") goPrev()
      if (e.key === "ArrowRight") goNext()
    }
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [onClose, goPrev, goNext])

  if (!photo) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === "es" ? "Fotografía ampliada" : "Enlarged photograph"}
      className="fixed inset-0 z-50 flex flex-col bg-foreground/95 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-4 py-4 md:px-8">
        <span className="text-xs uppercase tracking-[0.2em] text-background/70">
          {index + 1} / {photos.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-11 w-11 items-center justify-center rounded-full text-background/80 transition-colors hover:bg-background/10 hover:text-background"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-2 pb-2 md:px-16">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photo"
          className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full text-background/80 transition-colors hover:bg-background/10 hover:text-background md:left-6"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <div className="relative h-full w-full max-w-5xl">
          <Image
            key={photo.id}
            src={photo.src || "/placeholder.svg"}
            alt={photoAlt(photo)}
            fill
            sizes="100vw"
            priority
            className="object-contain"
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next photo"
          className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full text-background/80 transition-colors hover:bg-background/10 hover:text-background md:right-6"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="max-h-[38vh] overflow-y-auto border-t border-background/10 px-5 py-5 text-background md:px-16">
        <div className="mx-auto max-w-3xl">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-background/90 md:text-base">
            {photo.caption || (lang === "es" ? "Fotografía de Ariel Martel" : "Photograph by Ariel Martel")}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.16em] text-background/60">
            <time dateTime={photo.publishedAt}>{formatDate(photo.publishedAt, lang)}</time>
            <a
              href={photo.permalink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-background"
            >
              {lang === "es" ? "Ver en Instagram" : "View on Instagram"}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
