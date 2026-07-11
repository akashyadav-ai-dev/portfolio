"use client"

import React, { useLayoutEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"

type CardNavLink = {
  label: string
  href: string
  ariaLabel: string
}

export type CardNavItem = {
  label: string
  links: CardNavLink[]
}

export interface CardNavProps {
  items: CardNavItem[]
  logoNode?: React.ReactNode
  cta?: React.ReactNode
  actions?: React.ReactNode
  className?: string
  ease?: string
}

const CardNav: React.FC<CardNavProps> = ({
  items,
  logoNode,
  cta,
  actions,
  className = "",
  ease = "power3.out",
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const navRef = useRef<HTMLDivElement | null>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const reducedRef = useRef(false)

  const calculateHeight = () => {
    const navEl = navRef.current
    if (!navEl) return 280

    const isMobile = window.matchMedia("(max-width: 768px)").matches
    if (isMobile) {
      const contentEl = navEl.querySelector(
        ".card-nav-content"
      ) as HTMLElement | null
      if (contentEl) {
        const wasVisible = contentEl.style.visibility
        const wasPointerEvents = contentEl.style.pointerEvents
        const wasPosition = contentEl.style.position
        const wasHeight = contentEl.style.height

        contentEl.style.visibility = "visible"
        contentEl.style.pointerEvents = "auto"
        contentEl.style.position = "static"
        contentEl.style.height = "auto"

        // Force reflow so scrollHeight is accurate.
        void contentEl.offsetHeight

        const topBar = 60
        const padding = 16
        const contentHeight = contentEl.scrollHeight

        contentEl.style.visibility = wasVisible
        contentEl.style.pointerEvents = wasPointerEvents
        contentEl.style.position = wasPosition
        contentEl.style.height = wasHeight

        return topBar + contentHeight + padding
      }
    }
    return 280
  }

  const createTimeline = () => {
    const navEl = navRef.current
    if (!navEl) return null

    const duration = reducedRef.current ? 0 : 0.4

    gsap.set(navEl, { height: 60, overflow: "hidden" })
    gsap.set(cardsRef.current, { y: 40, opacity: 0 })

    const tl = gsap.timeline({ paused: true })

    tl.to(navEl, { height: calculateHeight, duration, ease })
    tl.to(
      cardsRef.current,
      {
        y: 0,
        opacity: 1,
        duration,
        ease,
        stagger: reducedRef.current ? 0 : 0.07,
      },
      "-=0.1"
    )

    return tl
  }

  useLayoutEffect(() => {
    reducedRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    const tl = createTimeline()
    tlRef.current = tl

    return () => {
      tl?.kill()
      tlRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ease, items])

  useLayoutEffect(() => {
    const handleResize = () => {
      if (!tlRef.current) return

      if (isExpanded) {
        const newHeight = calculateHeight()
        gsap.set(navRef.current, { height: newHeight })

        tlRef.current.kill()
        const newTl = createTimeline()
        if (newTl) {
          newTl.progress(1)
          tlRef.current = newTl
        }
      } else {
        tlRef.current.kill()
        const newTl = createTimeline()
        if (newTl) {
          tlRef.current = newTl
        }
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExpanded])

  const open = () => {
    const tl = tlRef.current
    if (!tl) return
    setIsExpanded(true)
    tl.play(0)
  }

  const close = () => {
    const tl = tlRef.current
    if (!tl) return
    tl.eventCallback("onReverseComplete", () => setIsExpanded(false))
    tl.reverse()
  }

  const toggleMenu = () => {
    if (isExpanded) close()
    else open()
  }

  // Close on Escape while open.
  useLayoutEffect(() => {
    if (!isExpanded) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExpanded])

  const setCardRef = (i: number) => (el: HTMLDivElement | null) => {
    if (el) cardsRef.current[i] = el
  }

  return (
    <header
      className={cn(
        "card-nav-container fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 z-50 w-[92%] max-w-[820px] -translate-x-1/2 sm:top-4",
        className
      )}
    >
      <nav
        ref={navRef}
        aria-label="Primary"
        className={cn(
          "card-nav relative block h-[60px] overflow-hidden rounded-2xl border border-border bg-background/80 p-0 shadow-sm backdrop-blur-xl",
          isExpanded && "open"
        )}
      >
        <div className="card-nav-top absolute inset-x-0 top-0 z-[2] flex h-[60px] items-center justify-between gap-2 p-2 pl-3">
          <button
            type="button"
            className="group order-2 flex size-9 cursor-pointer flex-col items-center justify-center gap-[6px] rounded-lg text-foreground transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 md:order-none"
            onClick={toggleMenu}
            aria-label={isExpanded ? "Close menu" : "Open menu"}
            aria-expanded={isExpanded}
            aria-controls="card-nav-content"
          >
            <span
              className={cn(
                "h-[2px] w-[24px] origin-center bg-current transition-[transform,opacity] duration-300 ease-linear group-hover:opacity-80",
                isExpanded && "translate-y-[4px] rotate-45"
              )}
            />
            <span
              className={cn(
                "h-[2px] w-[24px] origin-center bg-current transition-[transform,opacity] duration-300 ease-linear group-hover:opacity-80",
                isExpanded && "-translate-y-[4px] -rotate-45"
              )}
            />
          </button>

          <div className="order-1 flex items-center md:absolute md:top-1/2 md:left-1/2 md:order-none md:-translate-x-1/2 md:-translate-y-1/2">
            {logoNode}
          </div>

          <div className="order-3 flex items-center gap-1.5 md:order-none">
            {cta}
            {actions}
          </div>
        </div>

        <div
          id="card-nav-content"
          className={cn(
            "card-nav-content absolute inset-x-0 top-[60px] bottom-0 z-[1] flex flex-col items-stretch justify-start gap-2 p-2 md:flex-row md:items-end md:gap-3",
            isExpanded
              ? "visible pointer-events-auto"
              : "invisible pointer-events-none"
          )}
          aria-hidden={!isExpanded}
        >
          {items.slice(0, 3).map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              ref={setCardRef(idx)}
              className="nav-card relative flex h-auto min-h-[68px] min-w-0 flex-[1_1_auto] flex-col gap-2 rounded-xl bg-muted/60 p-4 ring-1 ring-border select-none md:h-full md:min-h-0 md:flex-[1_1_0%]"
            >
              <div className="text-[15px] font-medium tracking-tight text-foreground">
                {item.label}
              </div>
              <div className="mt-auto flex flex-col gap-1">
                {item.links.map((lnk, i) => (
                  <a
                    key={`${lnk.label}-${i}`}
                    href={lnk.href}
                    aria-label={lnk.ariaLabel}
                    onClick={close}
                    target={lnk.href.startsWith("#") ? undefined : "_blank"}
                    rel={
                      lnk.href.startsWith("#")
                        ? undefined
                        : "noreferrer noopener"
                    }
                    className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ArrowUpRight
                      className="size-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    {lnk.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default CardNav
