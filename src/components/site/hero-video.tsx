import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

const VIDEO_DESKTOP = "/hero-1440.mp4"
const VIDEO_MOBILE = "/hero-1080.mp4"
const POSTER = "/hero-poster.webp"

export function HeroVideo() {
  const [src, setSrc] = useState<string | null>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [paused, setPaused] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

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

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      void video.play()
      setPaused(false)
    } else {
      video.pause()
      setPaused(true)
    }
  }

  return (
    <>
      <div className="fixed inset-0 z-0" aria-hidden="true">
        <div
          className="pointer-events-none absolute inset-0 bg-primary bg-cover bg-center"
          style={{ backgroundImage: `url('${POSTER}')` }}
        />
        {src && !reducedMotion && (
          <video
            ref={videoRef}
            key={src}
            className="pointer-events-none absolute inset-0 size-full object-cover"
            src={src}
            poster={POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(11,31,58,0.45)_100%)]" />
      </div>

      {/* Control de pausa accesible (autoplay debe poder detenerse) */}
      {src && !reducedMotion && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={paused ? "Reproducir video de fondo" : "Pausar video de fondo"}
          className="fixed right-4 bottom-20 z-40 flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#00214A]/70 text-[#F5EFE0] backdrop-blur-sm transition-colors hover:bg-[#00214A]/90 focus-visible:ring-2 focus-visible:ring-[#C9A227]"
        >
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        </button>
      )}
    </>
  )
}