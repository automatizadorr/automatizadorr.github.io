export interface Testimonial {
  id: number
  name: string
  role: string
  quote: string
  avatar: string
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Marta Ibáñez",
    role: "Compró en Ñuñoa",
    quote:
      "Encontraron la casa que ni sabíamos que buscábamos. Gestión impecable del principio al fin, incluso nos ayudaron con la negociación.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Javier Sotomayor",
    role: "Vendió en Providencia",
    quote:
      "Tasación realista, fotos espectaculares y comprador en tres semanas. El proceso más transparente que he vivido en veinte años.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Lucía Ferrán",
    role: "Arrienda en Las Condes",
    quote:
      "Me trasladé a Santiago por trabajo y tenía departamento firmado en diez días. Cero sorpresas y un trato cercano de verdad.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Andrés Velasco",
    role: "Inversor habitual",
    quote:
      "Conozco el sector y sé lo difícil que es encontrar este nivel de criterio. Ahora toda mi cartera pasa por sus manos.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Carmen Deza",
    role: "Compró en La Florida",
    quote:
      "Nos acompañaron hasta con las mudanza y los colegios. Se nota que les importa la familia que entra en la casa, no solo la venta.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
  },
]
