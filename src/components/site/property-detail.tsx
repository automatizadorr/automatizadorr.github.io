import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { Bath, BedDouble, ChevronLeft, Heart, Maximize, Share2, Images } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Property } from "@/data/properties"
import { properties } from "@/data/properties"
import { WHATSAPP_BASE } from "@/components/site/whatsapp"
import { GalleryModal } from "@/components/site/gallery-modal"

const FAVORITES_KEY = "fontecilla_favorites"

function getFavorites(): string[] {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? "[]")
  } catch {
    return []
  }
}

function toggleFavorite(id: string) {
  const favs = getFavorites()
  const newFavs = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavs))
  window.dispatchEvent(new CustomEvent("favorites-updated"))
}

function formatPrice(p: Property): string {
  if (p.isUf) {
    return `${p.priceNumber.toLocaleString("es-CL")} UF`
  }
  const clp = p.priceNumber * 1000000
  return `$${clp.toLocaleString("es-CL")}`
}

function formatPricePerM2(p: Property): string {
  const pricePerM2 = p.priceNumber / p.m2
  if (p.isUf) {
    return `${pricePerM2.toFixed(1)} UF/m²`
  }
  const clpPerM2 = pricePerM2 * 1000000
  return `$${clpPerM2.toLocaleString("es-CL")}/m²`
}

function similarProperties(prop: Property): Property[] {
  return properties
    .filter(
      (p) =>
        p.id !== prop.id && p.zone === prop.zone && p.operation === prop.operation,
    )
    .slice(0, 3)
}

export function PropertyDetailPage() {
  const params = useParams()
  const slug = params.id ?? ""
  const [isFav, setIsFav] = useState(() => getFavorites().includes(
    properties.find((p) => p.slug === slug)?.id ?? "",
  ))

  const [property] = useState<Property | undefined>(
    properties.find((p) => p.slug === slug),
  )
  const [galleryOpen, setGalleryOpen] = useState(false)

  useEffect(() => {
    const handleUpdate = () => setIsFav(getFavorites().includes(property?.id ?? ""))
    window.addEventListener("favorites-updated", handleUpdate)
    return () => window.removeEventListener("favorites-updated", handleUpdate)
  }, [property])

  const toggleFav = () => {
    if (property) {
      toggleFavorite(property.id)
      setIsFav(!isFav)
    }
  }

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
    const code = property.code ? ` (código ${property.code})` : ""
    const msg = encodeURIComponent(
      `Hola, me interesa la propiedad "${property.title}" en ${property.zone}${code}. ¿Podrían darme más información?`,
    )
    window.open(`${WHATSAPP_BASE}?text=${msg}`, "_blank")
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
          {property.tourEnabled && (
            <button
              onClick={() => setGalleryOpen(true)}
              className="absolute right-4 bottom-4 z-20 flex items-center gap-2 rounded-full bg-black/60 px-3 py-2 text-white hover:bg-black/80"
            >
              <Images className="size-4" />
              Tour
            </button>
          )}
          <div className="absolute inset-0 bg-black/40" />
        </div>
      </div>

      <GalleryModal property={property} open={galleryOpen} onOpenChange={setGalleryOpen} />

      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <Button asChild variant="ghost" size="sm">
            <Link to="/propiedades">
              <ChevronLeft className="size-4" />
              Volver
            </Link>
          </Button>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleFav}
              className={isFav ? "text-accent" : ""}
            >
              <Heart className={`size-4 ${isFav ? "fill-current" : ""}`} />
            </Button>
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
              {property.code && (
                <span className="text-xs font-medium tracking-wider text-muted-foreground">
                  Código {property.code}
                </span>
              )}
            </div>

            <p className="mb-4 text-sm text-muted-foreground">
              {property.address ?? property.zone} · {property.m2} m² · {property.bedrooms} dorms{" "}
              {property.bathrooms > 1 ? "· " + property.bathrooms + " baños" : "· 1 baño"}
            </p>

            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              {formatPrice(property)}
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              <span className="font-semibold text-accent">{formatPricePerM2(property)}</span>
            </p>

            <div className="my-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div className="flex items-center gap-1.5">
                <Maximize className="size-4 text-accent" aria-hidden="true" />
                <span>
                  {property.m2} m² construidos
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <BedDouble className="size-4 text-accent" aria-hidden="true" />
                <span>
                  {property.bedrooms} {property.bedrooms === 1 ? "dormitorio" : "dormitorios"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Bath className="size-4 text-accent" aria-hidden="true" />
                <span>
                  {property.bathrooms} {property.bathrooms === 1 ? "baño" : "baños"}
                </span>
              </div>
            </div>

            <div className="mb-8 rounded-xl border border-border/60 bg-card p-6 shadow-lg">
              <h3 className="mb-3 font-display text-lg font-bold">Descripción</h3>
              <p className="text-muted-foreground">
                {property.description ?? property.title}
              </p>
              {property.totalImages && (
                <p className="mt-4 text-sm text-muted-foreground">
                  Galería con {property.gallery.length} de {property.totalImages} fotografías de la publicación original.
                </p>
              )}
            </div>

            <div className="mb-8">
              <h3 className="mb-3 font-display text-lg font-bold">Acciones</h3>
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-3">
                <Button onClick={handleWhatsApp} className="w-full sm:w-auto">
                  <span className="hidden sm:inline">Escríbenos por WhatsApp</span>
                  <span className="flex items-center justify-center">
                    WhatsApp
                  </span>
                </Button>
                {property.sourceUrl && (
                  <Button asChild variant="outline" className="w-full sm:w-auto">
                    <a href={property.sourceUrl} target="_blank" rel="noopener noreferrer">
                      Ver publicación original
                    </a>
                  </Button>
                )}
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
              {property.address && (
                <div className="flex justify-between gap-3 py-2">
                  <dt className="text-muted-foreground">Dirección</dt>
                  <dd className="max-w-[60%] text-right font-medium">
                    {property.address}
                  </dd>
                </div>
              )}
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
              <div className="flex justify-between py-2 text-sm">
                <dt className="text-muted-foreground">Precio/m²</dt>
                <dd className="font-medium text-accent">{formatPricePerM2(property)}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-muted-foreground">Operación</dt>
                <dd className="font-medium">{property.operation}</dd>
              </div>
            </dl>

            <Button className="mt-6 w-full" onClick={handleWhatsApp}>
              Contactar por WhatsApp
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
                        {formatPrice(p)} · {formatPricePerM2(p)}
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