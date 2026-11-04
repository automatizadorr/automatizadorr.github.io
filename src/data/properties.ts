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

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-")
}

function parsePrice(p: string): { number: number; isUf: boolean } {
  const ufMatch = p.match(/^([\d.,]+)\s*UF$/i)
  const clpMatch = p.match(/^\$\s*([\d.,]+)(?:,\s*\d{3})?(?:\.\d+)?$/i)
  if (ufMatch) {
    const num = ufMatch[1].replace(/[,.]/g, "")
    return { number: parseFloat(num), isUf: true }
  }
  if (clpMatch) {
    const num = clpMatch[1].replace(/[,.]/g, "")
    return { number: parseFloat(num) / 1000000, isUf: true }
  }
  return { number: 0, isUf: false }
}

function createGallery(img: string): string[] {
  return [
    img,
    `${img}&auto=format&fit=crop&w=1200`,
    `${img}&auto=format&fit=crop&w=1600`,
    `${img}&auto=format&fit=crop&w=800`,
  ]
}

export const properties: Property[] = [
  {
    id: "1",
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
    gallery: createGallery("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop"),
    tourEnabled: true,
    tag: "Oportunidad",
  },
  {
    id: "2",
    slug: "casa-patrimonial-restaurada-en-yungay",
    title: "Casa patrimonial restaurada en Yungay",
    zone: "Santiago Centro",
    operation: "Compra",
    price: "14.500 UF",
    priceNumber: 14500,
    isUf: true,
    m2: 160,
    bedrooms: 4,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    gallery: createGallery("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"),
    tourEnabled: true,
    tag: "Exclusiva",
  },
  {
    id: "3",
    slug: "atico-con-terraza-en-providencia",
    title: "Ático con terraza en Providencia",
    zone: "Providencia",
    operation: "Compra",
    price: "18.900 UF",
    priceNumber: 18900,
    isUf: true,
    m2: 110,
    bedrooms: 3,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    gallery: createGallery("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop"),
    tourEnabled: true,
    tag: "Destacada",
  },
  {
    id: "4",
    slug: "departamento-nuevo-con-bodega",
    title: "Departamento nuevo con bodega",
    zone: "Ñuñoa",
    operation: "Compra",
    price: "11.300 UF",
    priceNumber: 11300,
    isUf: true,
    m2: 82,
    bedrooms: 3,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop",
    gallery: createGallery("https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop"),
    tourEnabled: true,
    tag: "Nuevo",
  },
  {
    id: "5",
    slug: "casa-familiar-con-patio-grande",
    title: "Casa familiar con patio grande",
    zone: "La Florida",
    operation: "Compra",
    price: "9.800 UF",
    priceNumber: 9800,
    isUf: true,
    m2: 140,
    bedrooms: 4,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
    gallery: createGallery("https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop"),
    tourEnabled: true,
  },
  {
    id: "6",
    slug: "loft-de-diseño-en-barrio-italia",
    title: "Loft de diseño en Barrio Italia",
    zone: "Providencia",
    operation: "Arriendo",
    price: "$ 620.000/mes",
    priceNumber: 0.62,
    isUf: false,
    m2: 55,
    bedrooms: 1,
    bathrooms: 1,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop",
    gallery: createGallery("https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop"),
    tourEnabled: true,
    tag: "Destacada",
  },
  {
    id: "7",
    slug: "amoblado-con-vista-en-sanhattan",
    title: "Amoblado con vista en Sanhattan",
    zone: "Las Condes",
    operation: "Arriendo",
    price: "$ 950.000/mes",
    priceNumber: 0.95,
    isUf: false,
    m2: 85,
    bedrooms: 2,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
    gallery: createGallery("https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop"),
    tourEnabled: false,
  },
  {
    id: "8",
    slug: "casa-con-quincho-y-piscina",
    title: "Casa con quincho y piscina",
    zone: "Maipú",
    operation: "Compra",
    price: "10.500 UF",
    priceNumber: 10500,
    isUf: true,
    m2: 170,
    bedrooms: 4,
    bathrooms: 3,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
    gallery: createGallery("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop"),
    tourEnabled: true,
    tag: "Oportunidad",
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