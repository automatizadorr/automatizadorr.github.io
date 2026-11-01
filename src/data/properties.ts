export type Operacion = "Compra" | "Arriendo"

export interface Property {
  id: string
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
    id: "1",
    title: "Departamento luminoso junto al metro",
    zone: "Quinta Normal",
    operation: "Compra",
    price: "8.200 UF",
    m2: 68,
    bedrooms: 2,
    bathrooms: 1,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    tag: "Oportunidad",
  },
  {
    id: "2",
    title: "Casa patrimonial restaurada en Yungay",
    zone: "Santiago Centro",
    operation: "Compra",
    price: "14.500 UF",
    m2: 160,
    bedrooms: 4,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    tag: "Exclusiva",
  },
  {
    id: "3",
    title: "Ático con terraza en Providencia",
    zone: "Providencia",
    operation: "Compra",
    price: "18.900 UF",
    m2: 110,
    bedrooms: 3,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    tag: "Destacada",
  },
  {
    id: "4",
    title: "Departamento nuevo con bodega",
    zone: "Ñuñoa",
    operation: "Compra",
    price: "11.300 UF",
    m2: 82,
    bedrooms: 3,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop",
    tag: "Nuevo",
  },
  {
    id: "5",
    title: "Casa familiar con patio grande",
    zone: "La Florida",
    operation: "Compra",
    price: "9.800 UF",
    m2: 140,
    bedrooms: 4,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "6",
    title: "Loft de diseño en Barrio Italia",
    zone: "Providencia",
    operation: "Arriendo",
    price: "$ 620.000/mes",
    m2: 55,
    bedrooms: 1,
    bathrooms: 1,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop",
    tag: "Destacada",
  },
  {
    id: "7",
    title: "Amoblado con vista en Sanhattan",
    zone: "Las Condes",
    operation: "Arriendo",
    price: "$ 950.000/mes",
    m2: 85,
    bedrooms: 2,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "8",
    title: "Casa con quincho y piscina",
    zone: "Maipú",
    operation: "Compra",
    price: "10.500 UF",
    m2: 170,
    bedrooms: 4,
    bathrooms: 3,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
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
]
