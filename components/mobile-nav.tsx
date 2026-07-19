"use client"

import { useEffect, useState } from "react"
import { Aperture, Images, MessageCircle, UserRound } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/lib/i18n"
import { LanguageToggle } from "@/components/language-toggle"

export function MobileNav() {
  const { t } = useLanguage()
  const [active, setActive] = useState("work")

  const tabs = [
    { id: "work", label: t.nav.work, icon: Images },
    { id: "about", label: t.nav.about, icon: UserRound },
    { id: "contact", label: t.nav.contact, icon: MessageCircle },
  ]

  useEffect(() => {
    const ids = ["work", "about", "contact"]
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top that is intersecting.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) {
          setActive(visible[0].target.id)
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Fixed top wordmark bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-background/85 px-5 backdrop-blur-md lg:hidden">
        <a
          href="#work"
          className="font-serif text-lg tracking-tight text-foreground"
        >
          Elena Marsh
        </a>
        <Aperture className="h-5 w-5 text-accent" aria-hidden="true" />
      </div>

      {/* Fixed bottom tab bar */}
      <nav
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <ul className="flex items-stretch">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = active === tab.id
            return (
              <li key={tab.id} className="flex-1">
                <a
                  href={`#${tab.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex min-h-[3.5rem] flex-col items-center justify-center gap-1 text-[0.7rem] tracking-wide transition-colors",
                    isActive
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={isActive ? 2.25 : 1.75}
                    aria-hidden="true"
                  />
                  {tab.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
