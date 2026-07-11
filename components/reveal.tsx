"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

type RevealProps = React.ComponentProps<"div"> & {
  delay?: number
}

export function Reveal({ className, delay = 0, children, ...props }: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  // Default to visible so content is always perceivable without JS,
  // without IntersectionObserver support, or under reduced-motion.
  const [hidden, setHidden] = React.useState(false)

  useIsoLayoutEffect(() => {
    const node = ref.current
    if (!node) return

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    if (prefersReduced || !("IntersectionObserver" in window)) {
      setHidden(false)
      return
    }

    // Enable the enter animation only when JS + IO are available.
    setHidden(true)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHidden(false)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-reveal=""
      className={cn(
        "transition-all duration-700 ease-out motion-reduce:transition-none",
        hidden ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100",
        className
      )}
      style={{ transitionDelay: hidden ? `${delay}ms` : "0ms" }}
      {...props}
    >
      {children}
    </div>
  )
}
