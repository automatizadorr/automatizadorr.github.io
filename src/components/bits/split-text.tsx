import { motion, useReducedMotion, type Variants } from "motion/react"

import { cn } from "@/lib/utils"

interface SplitTextProps {
  text: string
  className?: string
  delay?: number
  stagger?: number
  as?: "h1" | "h2" | "h3" | "p" | "span"
}

const child: Variants = {
  hidden: {
    opacity: 0,
    y: "0.6em",
    rotateX: -35,
  },
  visible: {
    opacity: 1,
    y: "0em",
    rotateX: 0,
    transition: {
      duration: 0.7,
      ease: [0.2, 0.65, 0.3, 1],
    },
  },
}

export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.08,
  as = "span",
}: SplitTextProps) {
  const reduce = useReducedMotion()
  const Tag = as
  const words = text.split(" ")

  return (
    <Tag className={cn("inline-block", className)} aria-label={text}>
      <motion.span
        initial={reduce ? "visible" : "hidden"}
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: stagger, delayChildren: delay },
          },
        }}
        aria-hidden="true"
        className="inline-block [perspective:1000px]"
      >
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            variants={reduce ? undefined : child}
            className="inline-block whitespace-nowrap will-change-transform"
            style={{ transformOrigin: "top" }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  )
}
