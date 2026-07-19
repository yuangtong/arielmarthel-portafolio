"use client"

import { Camera, MessageCircle } from "lucide-react"
import { useLanguage, contact } from "@/lib/i18n"
import { LanguageToggle } from "@/components/language-toggle"

export function SidePanel() {
  const { t } = useLanguage()

  const nav = [
    { label: t.nav.work, href: "#work" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.contact, href: "#contact" },
  ]

  return (
    <header className="flex flex-col justify-between gap-10 lg:sticky lg:top-0 lg:h-screen lg:py-12">
      <div>
        <a href="#work" className="inline-block">
          <h1 className="font-serif text-4xl leading-[0.95] tracking-tight text-balance md:text-5xl">
            {t.nameLine1}
            <br />
            {t.nameLine2}
          </h1>
        </a>
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
          {t.tagline}
        </p>

        <nav aria-label="Primary" className="mt-8 hidden lg:block">
          <ul className="flex flex-row gap-6 lg:flex-col lg:gap-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center font-serif text-lg text-foreground/80 underline-offset-8 transition-colors hover:text-foreground hover:underline hover:decoration-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="hidden flex-col gap-5 lg:flex">
        <LanguageToggle />
        <div className="flex items-center gap-4">
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.a11y.instagram}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-accent hover:text-accent"
          >
            <Camera className="h-4 w-4" />
          </a>
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.a11y.whatsapp}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-accent hover:text-accent"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Ariel Martel
        </p>
      </div>
    </header>
  )
}
