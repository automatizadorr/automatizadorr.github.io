import { useRef, type ReactNode } from "react"

import { cn } from "@/lib/utils"

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  spotlightColor?: string
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(198, 161, 91, 0.18)",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative overflow-hidden rounded-xl bg-card [box-shadow:0_0_0_1px_rgba(11,31,58,0.06),0_2px_4px_rgba(11,31,58,0.05),0_12px_24px_rgba(11,31,58,0.06)]",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(480px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${spotlightColor}, transparent 65%)`,
        }}
      />
      {children}
    </div>
  )
}
