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
  address?: string
  code?: string
  description?: string
  totalImages?: number
  sourceUrl?: string
}

export const properties: Property[] = [
  {
    id: "KP513938",
    slug: "casa-parque-central-quilicura",
    title: "Espectacular casa en Parque Central",
    zone: "Quilicura",
    operation: "Compra",
    price: "$250.000.000",
    priceNumber: 250,
    isUf: false,
    m2: 100,
    bedrooms: 6,
    bathrooms: 2,
    image: "/props/quilicura/foto-01.webp",
    gallery: [
      "/props/quilicura/foto-01.webp",
      "/props/quilicura/foto-02.webp",
      "/props/quilicura/foto-03.webp",
      "/props/quilicura/foto-04.webp",
      "/props/quilicura/foto-05.webp",
    ],
    tourEnabled: true,
    tag: "Baño privado",
    address: "La Coruña 400, Norte de Quilicura",
    code: "KP513938",
    description:
      "Casa amplia y luminosa en el sector de Parque Central, pensada para familias que buscan espacio, comodidad y conectividad. Un dormitorio con baño privado en el primer nivel y cinco dormitorios adicionales en el segundo. Cocina equipada con muebles a medida, estacionamiento cubierto y patio trasero techado.",
    totalImages: 27,
    sourceUrl:
      "https://www.portalinmobiliario.com/MLC-4673426852-espectacular-casa-en-parque-central-quilicura-_JM",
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
  "Quilicura",
] as const