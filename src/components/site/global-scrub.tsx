import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 200
const CONCURRENCY = 4
const FRAME_SRC = (i: number, dir: string) =>
  `/${dir}/frame_${String(i).padStart(4, "0")}.webp`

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

export function GlobalScrub() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const slots: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(
      null
    )
    const frameDir = window.innerWidth >= 768 ? "frames-4k" : "frames"
    let lastProgress = 0
    let destroyed = false
    let raf = 0
    let activeLoads = 0
    let cursor = 1

    const sizeCanvas = () => {
      const dprCap = window.innerWidth < 768 ? 1.5 : 2
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap)
      const w = Math.round(window.innerWidth * dpr)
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
        ctx.clearRect(0, 0, canvas.width, canvas.height)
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
        img.src = FRAME_SRC(i, frameDir)
      })

    const pump = () => {
      while (
        !destroyed &&
        cursor <= TOTAL_FRAMES &&
        activeLoads < CONCURRENCY
      ) {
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

    const startPump = () => {
      if (destroyed) return
      cursor = 2
      pump()
    }

    window.addEventListener("resize", scheduleRender)

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let st: ScrollTrigger | undefined

    if (reduce) {
      lastProgress = 0.5
      void loadImage(Math.round(TOTAL_FRAMES / 2)).then((img) => {
        if (destroyed || !img) return
        slots[Math.round(TOTAL_FRAMES / 2) - 1] = img
        scheduleRender()
      })
    } else {
      void loadImage(1).then((img) => {
        if (destroyed) return
        if (img) slots[0] = img
        scheduleRender()
        if ("requestIdleCallback" in window) {
          window.requestIdleCallback(startPump, { timeout: 1500 })
        } else {
          setTimeout(startPump, 400)
        }
      })

      st = ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "max",
        onUpdate: (self) => {
          lastProgress = self.progress
          scheduleRender()
        },
      })
    }

    scheduleRender()

    return () => {
      destroyed = true
      st?.kill()
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener("resize", scheduleRender)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div
        className="absolute inset-0 bg-primary bg-cover bg-center"
        style={{ backgroundImage: "url('/frames/frame_0001.webp')" }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(11,31,58,0.45)_100%)]" />
    </div>
  )
}
