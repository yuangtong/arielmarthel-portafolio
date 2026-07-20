"use client"

import { useState } from "react"
import Image from "next/image"
import { photos, photoAlt } from "@/lib/photos"
import { Lightbox } from "@/components/lightbox"
import { useLanguage } from "@/lib/i18n"

function formatDate(value: string, lang: "en" | "es") {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "Instagram"
  return new Intl.DateTimeFormat(lang === "es" ? "es-PE" : "en-US", {
    month: "short",
    year: "numeric",
  }).format(date)
}

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const { lang } = useLanguage()

  return (
    <section aria-label="Photograph gallery" className="min-w-0">
      {/* Filter bar */}
      <div className="mb-8 border-b border-border pb-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {photos.length} {lang === "es" ? "fotografías" : "photographs"}
      </div>

      {/* Masonry grid */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {photos.map((photo, index) => {
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative block w-full break-inside-avoid overflow-hidden bg-muted text-left"
            >
              <Image
                src={photo.src || "/placeholder.svg"}
                alt={photoAlt(photo)}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-auto w-full object-cover transition-all duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="line-clamp-3 whitespace-pre-line font-serif text-base leading-snug text-background">
                  {photo.caption || (lang === "es" ? "Fotografía de Ariel Martel" : "Photograph by Ariel Martel")}
                </span>
                <span className="mt-2 text-xs uppercase tracking-[0.15em] text-background/70">
                  {formatDate(photo.publishedAt, lang)}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {activeIndex !== null && (
        <Lightbox
          photos={photos}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      )}
    </section>
  )
}
