import { useState, type FormEvent } from "react"
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react"

import { BlurFade } from "@/components/ui/blur-fade"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { Textarea } from "@/components/ui/textarea"
import { WHATSAPP_URL, WhatsAppIcon } from "@/components/site/whatsapp"
import { submitLead } from "@/lib/db"

interface Errors {
  nombre?: string
  email?: string
  telefono?: string
  mensaje?: string
}

export function ContactSection() {
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const nombre = String(data.get("nombre") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const telefono = String(data.get("telefono") ?? "").trim()
    const mensaje = String(data.get("mensaje") ?? "").trim()

    const next: Errors = {}
    if (nombre.length < 2) next.nombre = "Cuéntanos tu nombre."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      next.email = "Introduce un email válido."
    if (telefono && !/^[+\d][\d\s-]{6,16}$/.test(telefono))
      next.telefono = "El teléfono no parece correcto."
    if (mensaje.length < 10) next.mensaje = "Describe brevemente qué buscas."

    setErrors(next)
    if (Object.keys(next).length > 0) return

    setSending(true)
    setSendError(false)
    const ok = await submitLead({ name: nombre, email, phone: telefono, message: mensaje })
    setSending(false)
    if (ok) {
      setSent(true)
      form.reset()
    } else {
      setSendError(true)
    }
  }

  return (
    <section id="contacto" className="scroll-mt-20 relative px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      {/* Imagen principal arriba de la tarjeta */}
      <div className="mx-auto max-w-7xl rounded-3xl overflow-hidden shadow-xl border border-white/20 mb-12">
        <img
          src="/contact/background.webp"
          alt="Fachada departamento Quinta Normal"
          className="size-full object-cover object-center"
          loading="eager"
          width={1920}
          height={1080}
        />
      </div>

      <div className="mx-auto max-w-7xl grid gap-10 rounded-3xl border border-white/20 bg-white px-4 py-10 shadow-2xl sm:px-8 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <BlurFade inView direction="up" className="flex flex-col justify-center">
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-[#B00911] uppercase">
            Hablemos
          </p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl text-[#00214A]">
            Agenda una visita sin compromiso
          </h2>
          <p className="mt-4 max-w-md text-base text-[#00214A]/85 sm:text-lg">
            Cuéntanos qué hogar imaginas y te proponemos propiedades esta misma
            semana. Sin presión y sin letra pequeña.
          </p>

          <ul className="mt-8 space-y-4 text-sm [overflow-wrap:anywhere]">
            <li className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-[#B00911]/10 text-[#B00911]">
                <Phone className="size-4" aria-hidden="true" />
              </span>
              <a href="tel:+56956453047" className="font-medium text-[#00214A] hover:text-[#B00911] transition-colors">
                +56 9 5645 3047
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-[#B00911]/10 text-[#B00911]">
                <Mail className="size-4" aria-hidden="true" />
              </span>
              <a
                href="mailto:contacto@fontevillapropiedades.cl"
                className="font-medium text-[#00214A] hover:text-[#B00911] transition-colors"
              >
                contacto@fontevillapropiedades.cl
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-[#B00911]/10 text-[#B00911]">
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              <span className="font-medium text-[#00214A]">
                Quinta Normal, Santiago de Chile
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-[#B00911]/10 text-[#B00911]">
                <Clock className="size-4" aria-hidden="true" />
              </span>
              <span className="font-medium text-[#00214A]">
                Lun a Vie 9:30–19:00 · Sáb 10:00–14:00
              </span>
            </li>
          </ul>
        </BlurFade>

        <BlurFade inView direction="up" delay={0.12}>
          <Card className="border-[#B00911]/30 shadow-xl">
            <CardContent className="p-6 sm:p-8">
              {sent ? (
                <div
                  className="flex flex-col items-center gap-4 py-12 text-center"
                  role="status"
                >
                  <CheckCircle2
                    className="size-14 text-[#B00911]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-2xl font-semibold text-[#00214A]">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="max-w-sm text-[#00214A]/85">
                    Gracias por escribirnos. Te contactaremos en menos de 24
                    horas laborables.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="cursor-pointer text-sm font-semibold text-[#B00911] underline-offset-4 hover:underline transition-colors"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="nombre" className="text-[#00214A]/90">Nombre</Label>
                    <Input
                      id="nombre"
                      name="nombre"
                      placeholder="Tu nombre"
                      autoComplete="name"
                      aria-invalid={!!errors.nombre}
                    />
                    {errors.nombre && (
                      <p className="text-sm text-[#B00911]">{errors.nombre}</p>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[#00214A]/90">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="tu@email.com"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && (
                        <p className="text-sm text-[#B00911]">{errors.email}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefono" className="text-[#00214A]/90">
                        Teléfono{" "}
                        <span className="font-normal text-[#00214A]/60">
                          (opcional)
                        </span>
                      </Label>
                      <Input
                        id="telefono"
                        name="telefono"
                        type="tel"
                        placeholder="+56 9 1234 5678"
                        autoComplete="tel"
                        aria-invalid={!!errors.telefono}
                      />
                      {errors.telefono && (
                        <p className="text-sm text-[#B00911]">
                          {errors.telefono}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mensaje" className="text-[#00214A]/90">Mensaje</Label>
                    <Textarea
                      id="mensaje"
                      name="mensaje"
                      rows={4}
                      placeholder="Busco un departamento en Quinta Normal…"
                      aria-invalid={!!errors.mensaje}
                    />
                    {errors.mensaje && (
                      <p className="text-sm text-[#B00911]">{errors.mensaje}</p>
                    )}
                  </div>

                  <ShimmerButton
                    type="submit"
                    background="#B00911"
                    shimmerColor="#ffffff"
                    disabled={sending}
                    className="w-full text-sm font-semibold text-white disabled:opacity-60"
                  >
                    <span className="flex items-center gap-2">
                      <Send className="size-4" aria-hidden="true" />
                      {sending ? "Enviando…" : "Enviar mensaje"}
                    </span>
                  </ShimmerButton>

                  {sendError && (
                    <p role="alert" className="text-sm text-[#B00911]">
                      No pudimos registrar tu mensaje. Inténtalo de nuevo o escríbele directo por WhatsApp.
                    </p>
                  )}

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-lg border border-[#B00911]/40 bg-[#B00911]/10 py-2.5 text-sm font-semibold text-[#B00911] transition-colors hover:bg-[#B00911]/20 hover:border-[#B00911]/60"
                  >
                    <WhatsAppIcon className="size-4" />
                    O escríbele directo a Cynthia por WhatsApp
                  </a>
                </form>
              )}
            </CardContent>
          </Card>
        </BlurFade>
      </div>
    </section>
  )
}