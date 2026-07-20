"use client"

import Image from "next/image"
import { MessageCircle } from "lucide-react"
import { SidePanel } from "@/components/side-panel"
import { Gallery } from "@/components/gallery"
import { MobileNav } from "@/components/mobile-nav"
import { useLanguage, contact } from "@/lib/i18n"
import { photos, photoPeriod } from "@/lib/photos"

export default function Page() {
  const { t, lang } = useLanguage()

  return (
    <div className="mx-auto max-w-[1600px] px-5 pt-14 pb-24 md:px-10 lg:grid lg:grid-cols-[320px_1fr] lg:gap-14 lg:pt-0 lg:pb-0">
      <MobileNav />
      <SidePanel />

      <main className="py-10 lg:py-12">
        {/* Work */}
        <section id="work" className="scroll-mt-20 lg:scroll-mt-8">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="font-serif text-2xl md:text-3xl">{t.work.title}</h2>
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {photoPeriod || t.work.period}
            </span>
          </div>
          <Gallery />
        </section>

        {/* About */}
        <section
          id="about"
          className="mt-24 scroll-mt-20 border-t border-border pt-14 lg:scroll-mt-8"
        >
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start md:gap-14">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
              <Image
                src={photos[0]?.src || "/placeholder.jpg"}
                alt="Ariel Martel"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent">
                {t.about.kicker}
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-pretty md:text-4xl">
                {t.about.heading}
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="mt-24 scroll-mt-20 border-t border-border pt-14 lg:scroll-mt-8"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-accent">
            {t.contact.kicker}
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight text-pretty md:text-5xl">
            {t.contact.heading}
          </h2>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:max-w-3xl">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                {t.contact.instagramLabel}
              </p>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-lg text-foreground underline-offset-4 hover:underline"
              >
                {contact.instagramHandle}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                {t.contact.whatsappLabel}
              </p>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-2 text-lg text-foreground underline-offset-4 hover:underline"
              >
                <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                {t.contact.whatsappCta}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                {t.contact.locationLabel}
              </p>
              <p className="mt-1 text-lg text-foreground">
                {contact.location[lang]}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                {t.contact.availabilityLabel}
              </p>
              <p className="mt-1 text-lg text-foreground">
                {t.contact.availabilityValue}
              </p>
            </div>
          </div>

          <footer className="mt-20 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} Ariel Martel. {t.footer.rights}
            </span>
            <span>{t.footer.tagline}</span>
          </footer>
        </section>
      </main>
    </div>
  )
}
