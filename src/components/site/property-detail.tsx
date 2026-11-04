import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { Bath, BedDouble, ChevronLeft, Maximize, Share2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Property } from "@/data/properties"
import { properties } from "@/data/properties"
import { WHATSAPP_URL } from "@/components/site/whatsapp"

function formatPrice(p: Property): string {
  if (p.isUf) {
    return `${p.priceNumber.toLocaleString("es-CL")} UF`
  }
  const clp = p.priceNumber * 1000000
  return `$${clp.toLocaleString("es-CL")}`
}

function similarProperties(prop: Property): Property[] {
  return properties
    .filter(
      (p) =>
        p.id !== prop.id &&
        p.zone === prop.zone &&
        p.operation === prop.operation,
    )
    .slice(0, 3)
}

export function PropertyDetailPage() {
  const params = useParams()
  const slug = params.id ?? ""

  const [property] = useState<Property | undefined>(
    properties.find((p) => p.slug === slug) ??
      properties.find(
        (p) =>
          p.slug ===
          (p.title ?? "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, ""),
      ),
  )

  if (!property) {
    return (
      <section className="scroll-mt-20 px-4 py-20 text-center">
        <h1 className="mb-4 font-display text-3xl font-bold">
          Propiedad no encontrada
        </h1>
        <Button asChild>
          <Link to="/propiedades">Volver a propiedades</Link>
        </Button>
      </section>
    )
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: property.title,
        text: `Mira esta propiedad: ${property.title}`,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
    }
  }

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hola, me interesa la propiedad "${property.title}" (${property.zone}). ¿Podrían información?`,
    )
    window.open(`${WHATSAPP_URL}?text=${msg}`, "_blank")
  }

  const similar = similarProperties(property)

  return (
    <section className="scroll-mt-20">
      <div className="relative">
        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/70 to-transparent px-4 pb-8 pt-40 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-white drop-shadow-lg">
            {property.title}
          </h1>
        </div>
        <div className="relative h-[60vh] min-h-[400px] overflow-hidden sm:rounded-b-2xl">
          <img
            src={property.image}
            alt={property.title}
            className="size-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <Button asChild variant="ghost" size="sm">
            <Link to="/propiedades">
              <ChevronLeft className="size-4" />
              Volver
            </Link>
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={handleShare}>
              <Share2 className="size-4" />
            </Button>
          </div>
        </div>

        <div className="grid gap-8 lg:flex lg:gap-10 lg:items-start">
          <main className="lg:flex-1">
            <div className="mb-4 flex items-center gap-3">
              <Badge
                variant={property.operation === "Compra" ? "default" : "secondary"}
                className="font-semibold"
              >
                {property.operation}
              </Badge>
              {property.tag && <Badge>{property.tag}</Badge>}
            </div>

            <p className="mb-4 text-sm text-muted-foreground">
              {property.zone} · {property.m2} m² · {property.bedrooms} dorms{" "}
              {property.bathrooms > 1 ? "· " + property.bathrooms + " baños" : "· 1 baño"}
            </p>

            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              {formatPrice(property)}
            </h2>

            <div className="my-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div className="flex items-center gap-1.5">
                <Maximize className="size-4 text-accent" />
                <span>
                  {property.m2} m² construidos
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <BedDouble className="size-4 text-accent" />
                <span>
                  {property.bedrooms} {property.bedrooms === 1 ? "dormitorio" : "dormitorios"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Bath className="size-4 text-accent" />
                <span>
                  {property.bathrooms} {property.bathrooms === 1 ? "baño" : "baños"}
                </span>
              </div>
            </div>

            <div className="mb-8 rounded-xl border border-border/60 bg-card p-6 shadow-lg">
              <h3 className="mb-3 font-display text-lg font-bold">Descripción</h3>
              <p className="text-muted-foreground">
                {property.title}
              </p>
            </div>

            <div className="mb-8">
              <h3 className="mb-3 font-display text-lg font-bold">Acciones</h3>
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-3">
                <Button onClick={handleWhatsApp} className="w-full sm:w-auto">
                  <span className="hidden sm:inline">Escríbenos por WhatsApp</span>
                  <span className="flex items-center justify-center">
                    WhatsApp
                    <svg
                      className="ml-1.5 size-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M16.365 1.43c-1.9-.5-3.92-.65-5.93-.5-4.4 0-8.24 2.24-10.78 5.52C1.96 8.36 1.96 11.41 4.33 13.57a11.02 11.02 0 0 0 13.34.03 10.9 10.9 0 0 0 3.07-3.06 10.9 10.9 0 0 0 3.07-3.06 11.02 11.02 0 0 0 3.06-3.06A11.02 11.02 0 0 0 16.365 1.43ZM9.26 11.7l-.3-1.8-2.58-.4a.3.3 0 0 0-.33.29l-.07.26a9.02 9.02 0 0 0 10.18 10.18l.26-.1a.3.3 0 0 1 .33-.29l.38-.4 1.77-1.06a.3.3 0 0 1 .33-.07l.16.12a5.53 5.53 0 0 1-3.02 3.02 9.02 9.02 0 0 1-3.73-.97 5.53 5.53 0 0 1-1.06-1.54l-.12-.16a.3.3 0 0 1 .07-.33l1.06-1.77z" />
                      <path d="M5.4 8.55C4.3 9.7 3.5 11.14 3.5 12.68a8.9 8.9 0 0 0 1.8 4.16l-.12.17a.3.3 0 0 0 .07.21l.15.15.2.13a.3.3 0 0 0 .26.07.3.3 0 0 0 .26-.07l.2-1.4 1.27-.72a.3.3 0 0 1 .33.07l5.94 3.56a.3.3 0 0 1 .15.26l.06.25c.03.18-.05.35-.18.48l-.62.55a.3.3 0 0 1-.42.04l-.16-.08-3.9-2.33a.3.3 0 0 1-.13-.27V9.29c0-.14.06-.27.18-.38l.1-.09.1-.1a.3.3 0 0 1 .24-.13.3.3 0 0 1 .13.07l3.56 1.93 1.77-1.03a.3.3 0 0 1 .33.07l.12.09.14.09a.3.3 0 0 1 .14.17l.5 1.07a.3.3 0 0 1 .05.22l.04.14a.3.3 0 0 1-.3.33l-1.36.43-.16.04a.3.3 0 0 1-.27-.1L9.26 11.7z" />
                    </svg>
                  </span>
                </Button>
              </div>
            </div>
          </main>

          <aside className="sticky top-24 self-start rounded-xl border border-border/60 bg-card p-5 shadow-lg">
            <h3 className="mb-4 font-display text-lg font-bold">Datos rápidos</h3>
            <dl className="divide-y divide-border/40">
              <div className="flex justify-between py-2">
                <dt className="text-muted-foreground">Ubicación</dt>
                <dd className="font-medium">{property.zone}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-muted-foreground">Superficie</dt>
                <dd className="font-medium">{property.m2} m²</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-muted-foreground">Dormitorios</dt>
                <dd className="font-medium">{property.bedrooms}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-muted-foreground">Baños</dt>
                <dd className="font-medium">{property.bathrooms}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-muted-foreground">Precio</dt>
                <dd className="font-medium text-accent">{formatPrice(property)}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-muted-foreground">Operación</dt>
                <dd className="font-medium">{property.operation}</dd>
              </div>
            </dl>

            <Button
              asChild
              className="mt-6 w-full"
              onClick={handleWhatsApp}
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Contactar por WhatsApp
              </a>
            </Button>

            {similar.length > 0 && (
              <div className="mt-8">
                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Similar en zona
                </h4>
                <div className="space-y-3">
                  {similar.map((p) => (
                    <Link
                      key={p.id}
                      to={`/propiedades/${p.slug}`}
                      className="block rounded-lg border border-border/40 p-3 hover:shadow-md"
                    >
                      <p className="font-semibold text-sm">{p.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatPrice(p)}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}