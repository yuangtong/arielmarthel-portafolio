export type Category = "Portraits" | "Landscapes" | "Street" | "Architecture"

export type Photo = {
  id: string
  src: string
  title: string
  location: string
  year: string
  category: Category
  /** aspect ratio hint for masonry layout */
  orientation: "portrait" | "landscape"
}

export const categories: Category[] = [
  "Portraits",
  "Landscapes",
  "Street",
  "Architecture",
]

export const photos: Photo[] = [
  {
    id: "p1",
    src: "/gallery/portrait-01.png",
    title: "Quiet Light",
    location: "Lisbon, Portugal",
    year: "2024",
    category: "Portraits",
    orientation: "portrait",
  },
  {
    id: "l1",
    src: "/gallery/landscape-01.png",
    title: "Between Ridges",
    location: "Dolomites, Italy",
    year: "2023",
    category: "Landscapes",
    orientation: "landscape",
  },
  {
    id: "s1",
    src: "/gallery/street-01.png",
    title: "After the Rain",
    location: "London, UK",
    year: "2024",
    category: "Street",
    orientation: "portrait",
  },
  {
    id: "a1",
    src: "/gallery/architecture-01.png",
    title: "Concrete Rhythm",
    location: "Marseille, France",
    year: "2022",
    category: "Architecture",
    orientation: "portrait",
  },
  {
    id: "l2",
    src: "/gallery/landscape-02.png",
    title: "Golden Dunes",
    location: "Merzouga, Morocco",
    year: "2023",
    category: "Landscapes",
    orientation: "landscape",
  },
  {
    id: "p2",
    src: "/gallery/portrait-02.png",
    title: "Weathered Years",
    location: "Havana, Cuba",
    year: "2022",
    category: "Portraits",
    orientation: "portrait",
  },
  {
    id: "s2",
    src: "/gallery/street-02.png",
    title: "Neon Hours",
    location: "Tokyo, Japan",
    year: "2024",
    category: "Street",
    orientation: "landscape",
  },
  {
    id: "a2",
    src: "/gallery/architecture-02.png",
    title: "Ascension",
    location: "Vatican City",
    year: "2023",
    category: "Architecture",
    orientation: "portrait",
  },
  {
    id: "p3",
    src: "/gallery/portrait-03.png",
    title: "In Profile",
    location: "Studio, Berlin",
    year: "2024",
    category: "Portraits",
    orientation: "portrait",
  },
  {
    id: "l3",
    src: "/gallery/landscape-03.png",
    title: "Slow Tide",
    location: "Vestrahorn, Iceland",
    year: "2023",
    category: "Landscapes",
    orientation: "landscape",
  },
  {
    id: "s3",
    src: "/gallery/street-03.png",
    title: "The Vendor",
    location: "Marrakech, Morocco",
    year: "2022",
    category: "Street",
    orientation: "portrait",
  },
  {
    id: "a3",
    src: "/gallery/architecture-03.png",
    title: "Skyward",
    location: "New York, USA",
    year: "2024",
    category: "Architecture",
    orientation: "landscape",
  },
]
