export type Operacion = "Compra" | "Arriendo"

export interface Property {
  id: string
  slug: string
  title: string
  zone: string
  operation: Operacion
  price: string
  priceNumber: number
  isUf: boolean
  m2: number
  bedrooms: number
  bathrooms: number
  image: string
  gallery: string[]
  tourEnabled: boolean
  tag?: string
}

export const properties: Property[] = [
  {
    id: "demo-1",
    slug: "departamento-luminoso-junto-al-metro",
    title: "Departamento luminoso junto al metro",
    zone: "Quinta Normal",
    operation: "Compra",
    price: "8.200 UF",
    priceNumber: 8200,
    isUf: true,
    m2: 68,
    bedrooms: 2,
    bathrooms: 1,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "props/quinta-normal/foto-01-1600.webp",
      "props/quinta-normal/foto-02-480.webp",
      "props/quinta-normal/foto-03-480.webp",
      "props/quinta-normal/foto-04-480.webp",
    ],
    tourEnabled: true,
    tag: "Demostración",
  },
]

export const zonas = [
  "Quinta Normal",
  "Santiago Centro",
  "Providencia",
  "Ñuñoa",
  "Las Condes",
  "La Florida",
  "Maipú",
  "La Reina",
] as const