export type Operacion = "Compra" | "Alquiler"

export interface Property {
  id: number
  title: string
  zone: string
  operation: Operacion
  price: string
  m2: number
  bedrooms: number
  bathrooms: number
  image: string
  tag?: string
}

export const properties: Property[] = [
  {
    id: 1,
    title: "Villa Serrana con piscina",
    zone: "La Moraleja",
    operation: "Compra",
    price: "1.195.000 €",
    m2: 320,
    bedrooms: 5,
    bathrooms: 4,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    tag: "Exclusiva",
  },
  {
    id: 2,
    title: "Ático con terraza en Chamberí",
    zone: "Chamberí",
    operation: "Compra",
    price: "645.000 €",
    m2: 128,
    bedrooms: 3,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    tag: "Destacada",
  },
  {
    id: 3,
    title: "Salamanca reformado, luz total",
    zone: "Salamanca",
    operation: "Alquiler",
    price: "2.400 €/mes",
    m2: 142,
    bedrooms: 3,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Chalet adosado con jardín",
    zone: "Pozuelo de Alarcón",
    operation: "Compra",
    price: "520.000 €",
    m2: 210,
    bedrooms: 4,
    bathrooms: 3,
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop",
    tag: "Nuevo",
  },
  {
    id: 5,
    title: "Casa de campo restaurada",
    zone: "Mirasierra",
    operation: "Compra",
    price: "890.000 €",
    m2: 280,
    bedrooms: 4,
    bathrooms: 3,
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Loft de diseño en Triana",
    zone: "Aravaca",
    operation: "Alquiler",
    price: "1.850 €/mes",
    m2: 96,
    bedrooms: 2,
    bathrooms: 1,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop",
    tag: "Destacada",
  },
  {
    id: 7,
    title: "Cocina de autor, hogar de siempre",
    zone: "Retiro",
    operation: "Compra",
    price: "710.000 €",
    m2: 118,
    bedrooms: 3,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 8,
    title: "Suite principal con spa",
    zone: "Nuevo Estilo",
    operation: "Alquiler",
    price: "3.100 €/mes",
    m2: 156,
    bedrooms: 3,
    bathrooms: 3,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
    tag: "Exclusiva",
  },
]

export const zonas = [
  "Salamanca",
  "Chamberí",
  "Retiro",
  "Mirasierra",
  "Pozuelo de Alarcón",
  "Aravaca",
  "La Moraleja",
  "Ciudad Jardín",
]
