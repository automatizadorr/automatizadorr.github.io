import { Quote, Star } from "lucide-react"

import { BlurFade } from "@/components/ui/blur-fade"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { testimonials } from "@/data/testimonials"

export function TestimonialsSection() {
  return (
    <section id="testimonios" className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl border border-white/40 bg-background/75 px-4 py-14 shadow-2xl backdrop-blur-md sm:px-8 sm:py-16 lg:px-12">
        <BlurFade inView direction="up" className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-accent uppercase">
            Palabra de cliente
          </p>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            Historias con final feliz
          </h2>
        </BlurFade>

        <BlurFade inView direction="up" delay={0.1}>
          <Carousel
            opts={{ align: "start", loop: true }}
            className="w-full"
            aria-label="Testimonios de clientes"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((t) => (
                <CarouselItem
                  key={t.id}
                  className="basis-full pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <figure className="flex h-full flex-col gap-4 rounded-xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-xl">
                    <Quote
                      className="size-6 text-accent"
                      aria-hidden="true"
                    />
                    <blockquote className="flex-1 text-sm leading-relaxed text-foreground/85">
                      “{t.quote}”
                    </blockquote>
                    <div
                      className="flex gap-0.5"
                      aria-label="Valoración: 5 de 5 estrellas"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="size-4 fill-accent text-accent"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <figcaption className="flex items-center gap-3 border-t border-border/70 pt-4">
                      <img
                        src={t.avatar}
                        alt={`Retrato de ${t.name}`}
                        width={40}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        className="size-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.role}</p>
                      </div>
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious
              className="left-0 cursor-pointer bg-card/90 shadow-md backdrop-blur"
              aria-label="Anterior"
            />
            <CarouselNext
              className="right-0 cursor-pointer bg-card/90 shadow-md backdrop-blur"
              aria-label="Siguiente"
            />
          </Carousel>
        </BlurFade>
      </div>
    </section>
  )
}
