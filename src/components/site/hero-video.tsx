import { useEffect, useState } from "react"

const VIDEO_DESKTOP = "/hero-1440.mp4"
const VIDEO_MOBILE = "/hero-1080.mp4"
const POSTER = "/hero-poster.webp"

export function HeroVideo() {
  const [src, setSrc] = useState<string | null>(null)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")

    const sync = () => {
      setSrc(desktop.matches ? VIDEO_DESKTOP : VIDEO_MOBILE)
      setReducedMotion(reduced.matches)
    }
    sync()
    desktop.addEventListener("change", sync)
    reduced.addEventListener("change", sync)
    return () => {
      desktop.removeEventListener("change", sync)
      reduced.removeEventListener("change", sync)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div
        className="absolute inset-0 bg-primary bg-cover bg-center"
        style={{ backgroundImage: `url('${POSTER}')` }}
      />
      {src && !reducedMotion && (
        <video
          key={src}
          className="absolute inset-0 size-full object-cover"
          src={src}
          poster={POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      )}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(11,31,58,0.45)_100%)]" />
    </div>
  )
}
