"use client"

import { useLanguage, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const options: { value: Lang; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "es", label: "ES" },
]

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.a11y.toggleLang}
      className={cn(
        "inline-flex items-center rounded-full border border-border p-0.5",
        className,
      )}
    >
      {options.map((opt) => {
        const isActive = lang === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setLang(opt.value)}
            aria-pressed={isActive}
            className={cn(
              "min-h-9 rounded-full px-3 text-xs font-medium tracking-[0.15em] transition-colors",
              isActive
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
