import { motion, useReducedMotion, type Variants } from "motion/react"

import { cn } from "@/lib/utils"

interface BlurTextProps {
  text: string
  className?: string
  delay?: number
}

const words: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 8 },
  visible: (i: number) => ({
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: {
      delay: i * 0.06,
      duration: 0.55,
      ease: "easeOut",
    },
  }),
}

export function BlurText({ text, className, delay = 0 }: BlurTextProps) {
  const reduce = useReducedMotion()
  const parts = text.split(" ")

  return (
    <p className={cn("inline", className)} aria-label={text}>
      {parts.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={reduce ? "visible" : "hidden"}
          animate="visible"
          custom={reduce ? 0 : i + delay / 0.06}
          variants={words}
          aria-hidden="true"
          className="inline-block will-change-[filter,transform]"
        >
          {word}
          {i < parts.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </p>
  )
}
