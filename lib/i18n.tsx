"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import type { Category } from "@/lib/photos"

export type Lang = "en" | "es"

/** Public contact details for Ariel Martel. */
export const contact = {
  instagramHandle: "@arielmartel__",
  instagramUrl: "https://www.instagram.com/arielmartel__",
  // Update this WhatsApp number (international format, no "+" or spaces).
  whatsappNumber: "51999999999",
  whatsappUrl: "https://wa.me/51999999999",
  location: { en: "Lima, Peru", es: "Lima, Perú" },
}

type Dict = {
  nameLine1: string
  nameLine2: string
  tagline: string
  nav: { work: string; about: string; contact: string }
  work: { title: string; period: string }
  filterAll: string
  categories: Record<Category, string>
  about: {
    kicker: string
    heading: string
    p1: string
    p2: string
  }
  contact: {
    kicker: string
    heading: string
    locationLabel: string
    instagramLabel: string
    whatsappLabel: string
    whatsappCta: string
    availabilityLabel: string
    availabilityValue: string
  }
  footer: { rights: string; tagline: string }
  a11y: {
    instagram: string
    whatsapp: string
    toggleLang: string
  }
}

const en: Dict = {
  nameLine1: "Ariel",
  nameLine2: "Martel",
  tagline:
    "Photographer based in Lima, Peru. Capturing light and story across portraits, landscapes, streets, and structures.",
  nav: { work: "Work", about: "About", contact: "Contact" },
  work: { title: "Selected Work", period: "2022 — 2024" },
  filterAll: "All",
  categories: {
    Portraits: "Portraits",
    Landscapes: "Landscapes",
    Street: "Street",
    Architecture: "Architecture",
  },
  about: {
    kicker: "About",
    heading: "Photographs that hold a breath before the moment passes.",
    p1: "I'm Ariel Martel, a photographer based in Lima, Peru. I work at the edge of documentary and fine art — following light through quiet streets, open landscapes, and the faces of the people I meet along the way.",
    p2: "Every frame is shot on location and made to be lived with. If you'd like to work together or just talk about a project, I'd love to hear from you.",
  },
  contact: {
    kicker: "Contact",
    heading: "Have a story worth telling? Let's make something lasting.",
    locationLabel: "Based in",
    instagramLabel: "Instagram",
    whatsappLabel: "WhatsApp",
    whatsappCta: "Message on WhatsApp",
    availabilityLabel: "Availability",
    availabilityValue: "Open for bookings",
  },
  footer: {
    rights: "All rights reserved.",
    tagline: "Fine Art & Documentary Photography",
  },
  a11y: {
    instagram: "Ariel Martel on Instagram",
    whatsapp: "Message Ariel Martel on WhatsApp",
    toggleLang: "Switch language",
  },
}

const es: Dict = {
  nameLine1: "Ariel",
  nameLine2: "Martel",
  tagline:
    "Fotógrafo radicado en Lima, Perú. Capturando luz e historias en retratos, paisajes, calles y arquitectura.",
  nav: { work: "Trabajo", about: "Sobre mí", contact: "Contacto" },
  work: { title: "Trabajo Seleccionado", period: "2022 — 2024" },
  filterAll: "Todo",
  categories: {
    Portraits: "Retratos",
    Landscapes: "Paisajes",
    Street: "Calle",
    Architecture: "Arquitectura",
  },
  about: {
    kicker: "Sobre mí",
    heading: "Fotografías que contienen el aliento antes de que el momento pase.",
    p1: "Soy Ariel Martel, fotógrafo radicado en Lima, Perú. Trabajo en el límite entre lo documental y lo artístico — siguiendo la luz por calles tranquilas, paisajes abiertos y los rostros de las personas que encuentro en el camino.",
    p2: "Cada imagen se toma en locación y está hecha para acompañarte con el tiempo. Si quieres trabajar juntos o conversar sobre un proyecto, me encantaría saber de ti.",
  },
  contact: {
    kicker: "Contacto",
    heading: "¿Tienes una historia que contar? Creemos algo que perdure.",
    locationLabel: "Radicado en",
    instagramLabel: "Instagram",
    whatsappLabel: "WhatsApp",
    whatsappCta: "Escríbeme por WhatsApp",
    availabilityLabel: "Disponibilidad",
    availabilityValue: "Abierto a proyectos",
  },
  footer: {
    rights: "Todos los derechos reservados.",
    tagline: "Fotografía Artística y Documental",
  },
  a11y: {
    instagram: "Ariel Martel en Instagram",
    whatsapp: "Escribir a Ariel Martel por WhatsApp",
    toggleLang: "Cambiar idioma",
  },
}

const dictionaries: Record<Lang, Dict> = { en, es }

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
  t: Dict
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = "am-lang"

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en")

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === "en" || stored === "es") {
      setLangState(stored)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }, [])

  const toggle = useCallback(() => {
    setLangState((prev) => {
      const next = prev === "en" ? "es" : "en"
      window.localStorage.setItem(STORAGE_KEY, next)
      return next
    })
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return ctx
}
