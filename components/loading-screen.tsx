"use client"

import * as React from "react"
import dynamic from "next/dynamic"

// WebGL background — client only. If it fails to load or WebGL is unavailable
// it simply renders nothing and the solid background remains.
const LightRays = dynamic(() => import("@/components/reactbits/LightRays"), {
  ssr: false,
})

/**
 * First-load splash. Rendered immediately (present in the server HTML so it
 * covers content on first paint), then fades out via CSS — so it still hides
 * cleanly without JS. JS removes it from the DOM once the animation is done.
 * Honors prefers-reduced-motion (shorter fade, no WebGL rays).
 */
export function LoadingScreen() {
  const [done, setDone] = React.useState(false)
  const [reduced, setReduced] = React.useState(true)

  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    setReduced(prefersReduced)

    const total = prefersReduced ? 700 : 1900
    const timer = window.setTimeout(() => setDone(true), total)
    return () => window.clearTimeout(timer)
  }, [])

  if (done) return null

  return (
    <div
      aria-hidden="true"
      className="loading-screen fixed inset-0 z-[200] grid place-items-center overflow-hidden bg-background"
    >
      {!reduced ? (
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <LightRays
            raysOrigin="top-center"
            raysColor="#ffffff"
            raysSpeed={1.1}
            lightSpread={0.8}
            rayLength={2.2}
            followMouse={false}
            saturation={0}
            fadeDistance={1.1}
            className="h-full w-full"
          />
        </div>
      ) : null}

      <div className="relative flex flex-col items-center gap-5 motion-safe:animate-[fade-up_0.6s_ease-out_both]">
        <span className="grid size-16 place-items-center rounded-2xl bg-primary text-xl font-bold tracking-tight text-primary-foreground ring-1 ring-foreground/10">
          AY
        </span>
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm font-medium tracking-tight text-foreground">
            Akash Yadav
          </span>
          <span
            aria-hidden="true"
            className="relative h-px w-24 overflow-hidden rounded-full bg-border"
          >
            <span className="loading-bar absolute inset-y-0 left-0 w-1/3 rounded-full bg-foreground" />
          </span>
        </div>
      </div>
    </div>
  )
}
