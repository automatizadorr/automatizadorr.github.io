import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 120
const CONCURRENCY = 4
const FRAME_SRC = (i: number) =>
  `/frames/frame_${String(i).padStart(4, "0")}.jpg`

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number
) {
  const ir = img.width / img.height
  const cr = w / h
  let dw = w
  let dh = h
  if (ir > cr) {
    dw = h * ir
  } else {
    dh = w / ir
  }
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh)
}

export function ScrollScrub() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const slots: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(
      null
    )
    let lastProgress = 0
    let destroyed = false
    let raf = 0
    let activeLoads = 0
    let cursor = 1
    let firstFailed = false

    const drawPlaceholder = () => {
      const w = canvas.width
      const h = canvas.height
      const grad = ctx.createLinearGradient(0, 0, w, h)
      grad.addColorStop(0, "#0b1f3a")
      grad.addColorStop(1, "#16294a")
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      ctx.strokeStyle = "rgba(198,161,91,0.18)"
      ctx.lineWidth = 1
      for (let x = 0; x < w; x += 80) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = 0; y < h; y += 80) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      ctx.fillStyle = "#c6a15b"
      ctx.font = `700 ${Math.round(w / 42)}px "Playfair Display", Georgia, serif`
      ctx.textAlign = "center"
      ctx.fillText("Recorrido inmersivo 3D", w / 2, h / 2 - w / 60)
    }

    const sizeCanvas = () => {
      const dprCap = window.innerWidth < 768 ? 1.5 : 2
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap)
      const rect = section.getBoundingClientRect()
      const w = Math.round(rect.width * dpr)
      const h = Math.round(window.innerHeight * dpr)
      if (w === canvas.width && h === canvas.height) return
      canvas.width = w
      canvas.height = h
      ctx.imageSmoothingQuality = "high"
    }

    const render = () => {
      sizeCanvas()
      const target = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(lastProgress * TOTAL_FRAMES)
      )
      let idx = target
      while (idx >= 0 && !slots[idx]) idx--
      if (idx < 0) {
        if (firstFailed) {
          drawPlaceholder()
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height)
        }
        return
      }
      drawCover(ctx, slots[idx]!, canvas.width, canvas.height)
    }

    const scheduleRender = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        render()
      })
    }

    const loadImage = (i: number) =>
      new Promise<HTMLImageElement | null>((resolve) => {
        const img = new Image()
        img.decoding = "async"
        img.onload = () => resolve(img)
        img.onerror = () => resolve(null)
        img.src = FRAME_SRC(i)
      })

    const pump = () => {
      while (!destroyed && cursor <= TOTAL_FRAMES && activeLoads < CONCURRENCY) {
        const i = cursor++
        activeLoads++
        void loadImage(i).then((img) => {
          activeLoads--
          if (destroyed) return
          if (img) slots[i - 1] = img
          scheduleRender()
          pump()
        })
      }
    }

    window.addEventListener("resize", scheduleRender)

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let st: ScrollTrigger | undefined

    if (reduce) {
      lastProgress = 1
    } else {
      st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          lastProgress = self.progress
          scheduleRender()
        },
      })
    }

    let started = false
    const startLoading = () => {
      if (started || destroyed) return
      started = true
      if (reduce) {
        void loadImage(TOTAL_FRAMES).then((img) => {
          if (destroyed) return
          if (img) slots[TOTAL_FRAMES - 1] = img
          scheduleRender()
        })
        return
      }
      void loadImage(1).then((img) => {
        if (destroyed) return
        if (img) slots[0] = img
        else firstFailed = true
        scheduleRender()
        cursor = 2
        pump()
      })
    }

    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) {
                startLoading()
                io?.disconnect()
              }
            },
            { rootMargin: "60% 0px" }
          )
    if (io) io.observe(section)
    else startLoading()

    scheduleRender()

    return () => {
      destroyed = true
      st?.kill()
      io?.disconnect()
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener("resize", scheduleRender)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-[220vh]"
      aria-label="Recorrido inmersivo"
    >
      <div
        className="sticky top-0 h-screen overflow-hidden bg-primary bg-cover bg-center"
        style={{ backgroundImage: "url('/frames/frame_0001.jpg')" }}
      >
        <canvas ref={canvasRef} className="size-full" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(11,31,58,0.5)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-primary/90 to-transparent" />
        <div className="absolute bottom-10 left-4 max-w-md sm:left-6 lg:left-8">
          <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-accent uppercase">
            Recorrido inmersivo
          </p>
          <p className="font-display text-2xl font-semibold text-white sm:text-3xl">
            Desliza y recorre la casa antes de visitarla.
          </p>
        </div>
      </div>
    </section>
  )
}
