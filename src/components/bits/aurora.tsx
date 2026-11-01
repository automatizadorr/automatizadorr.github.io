import { useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

export function Aurora({ className }: { className?: string }) {
  const reduce = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className={cn(
          "absolute -inset-[20%] opacity-60 blur-3xl",
          !reduce && "animate-aurora-a"
        )}
        style={{
          background:
            "radial-gradient(closest-side at 30% 35%, oklch(0.55 0.09 262 / 0.55), transparent 70%)",
        }}
      />
      <div
        className={cn(
          "absolute -inset-[20%] opacity-50 blur-3xl",
          !reduce && "animate-aurora-b"
        )}
        style={{
          background:
            "radial-gradient(closest-side at 70% 60%, oklch(0.76 0.11 85 / 0.35), transparent 70%)",
        }}
      />
      <div
        className={cn(
          "absolute -inset-[20%] opacity-40 blur-3xl",
          !reduce && "animate-aurora-c"
        )}
        style={{
          background:
            "radial-gradient(closest-side at 50% 80%, oklch(0.85 0.06 85 / 0.3), transparent 70%)",
        }}
      />
    </div>
  )
}
