import { MapPin } from "lucide-react"

import { Marquee } from "@/components/ui/marquee"
import { zonas } from "@/data/properties"

export function ZonesMarquee() {
  return (
    <section
      aria-label="Zonas destacadas"
      className="border-y border-white/10 bg-primary/45 py-5 backdrop-blur-sm"
    >
      <Marquee pauseOnHover className="[--duration:32s] [--gap:2.5rem]">
        {zonas.map((z) => (
          <span
            key={z}
            className="flex items-center gap-2.5 font-display text-lg text-primary-foreground/75"
          >
            <MapPin className="size-4 text-accent" aria-hidden="true" />
            {z}
          </span>
        ))}
      </Marquee>
    </section>
  )
}
