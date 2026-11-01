import {
  Building2,
  Coins,
  FileSearch,
  KeyRound,
  Landmark,
  MapPinned,
  PiggyBank,
  ReceiptText,
  type LucideIcon,
} from "lucide-react"

export interface Tip {
  id: number
  icon: string
  tag: string
  title: string
  description: string
  clue: string
}

export const tipIcons: Record<string, LucideIcon> = {
  "piggy-bank": PiggyBank,
  coins: Coins,
  receipt: ReceiptText,
  "file-search": FileSearch,
  building: Building2,
  key: KeyRound,
  landmark: Landmark,
  "map-pin": MapPinned,
}

export const fallbackTips: Tip[] = [
  {
    id: 1,
    icon: "piggy-bank",
    tag: "Primera vivienda",
    title: "Subsidio DS49: tu pie con ayuda del Estado",
    description:
      "El Fondo Solidario de Vivienda aporta entre 500 y 1.000 UF según tramo, y se postula con ahorro previo en la cuenta 2 de la AFC o un depósito a plazo.",
    clue: "Las postulaciones abren 1 a 2 veces al año: el ahorro se prepara meses antes.",
  },
  {
    id: 2,
    icon: "coins",
    tag: "Financiamiento",
    title: "En Chile todo se transa en UF",
    description:
      "Compras, créditos hipotecarios y dividendos se expresan en UF y se reajustan cada 1 de enero. Tu sueldo está en pesos: simula el dividendo con colchón.",
    clue: "Agrega 1 a 2 puntos de interés a cualquier simulación antes de aprobar un crédito.",
  },
  {
    id: 3,
    icon: "receipt",
    tag: "Compra",
    title: "Suma 4–6% de gastos operacionales",
    description:
      "Notaría, Conservador de Bienes Raíces, tasación, estudio de títulos y seguro de desgravamen se pagan aparte del precio de la propiedad.",
    clue: "Sobre 10.000 UF de precio, reserva al menos 500 UF adicionales.",
  },
  {
    id: 4,
    icon: "file-search",
    tag: "Compra",
    title: "Estudio de títulos antes de la promesa",
    description:
      "Certificado de dominio vigente, hipotecas y gravámenes, prohibiciones e interdicciones: así verificas que el vendedor puede vender libre de cargas.",
    clue: "Es tu seguro jurídico. Nunca firmes una promesa sin él.",
  },
  {
    id: 5,
    icon: "building",
    tag: "Departamentos",
    title: "Ley 21.442 de copropiedad",
    description:
      "Antes de comprar un departamento pide el reglamento de copropiedad, los estados de pago y las actas de asamblea del último año.",
    clue: "Un edificio sin fondo de reserva sano es una deuda futura para ti.",
  },
  {
    id: 6,
    icon: "key",
    tag: "Arriendo",
    title: "La Ley 18.101 te protege",
    description:
      "En arriendos de vivienda la garantía no puede superar 1 mes de arriendo y las multas por atraso están reguladas por ley.",
    clue: "Guarda el depósito y todo acuerdo por escrito: WhatsApp sirve como respaldo.",
  },
  {
    id: 7,
    icon: "landmark",
    tag: "Venta",
    title: "¿Tu venta paga impuesto?",
    description:
      "Vender con ganancia puede generar impuesto a la ganancia inmobiliaria. El avalúo fiscal y tu situación como contribuyente definen si aplican exenciones.",
    clue: "Revisa avalúo y tasación comercial antes de fijar el precio de lista.",
  },
  {
    id: 8,
    icon: "map-pin",
    tag: "Urbanismo",
    title: "El plan regulador vale plata",
    description:
      "Uso de suelo, edificabilidad y nuevas líneas de metro pueden revalorizar o limitar tu propiedad. Como planificadora urbana, lo reviso contigo antes de comprar.",
    clue: "Pide certificado de informaciones previas en la DOM de la comuna.",
  },
]
