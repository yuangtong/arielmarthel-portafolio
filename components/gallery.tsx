"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { categories, photos, type Category } from "@/lib/photos"
import { Lightbox } from "@/components/lightbox"
import { cn } from "@/lib/utils"

type Filter = "All" | Category

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All")
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const visible = useMemo(
    () => (filter === "All" ? photos : photos.filter((p) => p.category === filter)),
    [filter],
  )

  const filters: Filter[] = ["All", ...categories]

  return (
    <section aria-label="Photograph gallery" className="min-w-0">
      {/* Filter bar */}
      <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-border pb-5">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={cn(
              "min-h-11 text-sm tracking-wide transition-colors",
              filter === f
                ? "text-foreground underline decoration-accent decoration-2 underline-offset-8"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {f}
            <span className="ml-1 align-super text-[0.65rem] text-muted-foreground">
              {f === "All" ? photos.length : photos.filter((p) => p.category === f).length}
            </span>
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {visible.map((photo) => {
          const globalIndex = visible.indexOf(photo)
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(globalIndex)}
              className="group relative block w-full break-inside-avoid overflow-hidden bg-muted text-left"
            >
              <Image
                src={photo.src || "/placeholder.svg"}
                alt={`${photo.title} — ${photo.location}`}
                width={800}
                height={photo.orientation === "portrait" ? 1000 : 600}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-auto w-full object-cover transition-all duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="font-serif text-lg text-background">{photo.title}</span>
                <span className="text-xs uppercase tracking-[0.15em] text-background/70">
                  {photo.location} · {photo.year}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {activeIndex !== null && (
        <Lightbox
          photos={visible}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      )}
    </section>
  )
}
