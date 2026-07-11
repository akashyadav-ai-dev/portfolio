"use client"

import * as React from "react"
import { useReducedMotion } from "motion/react"
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface CarouselItem {
  id: number
  title: string
  description: string
  icon?: React.ReactNode
  meta?: string
  featured?: boolean
  onReadMore?: () => void
}

export interface CarouselProps {
  items: CarouselItem[]
  baseWidth?: number
  loop?: boolean
}

/**
 * A simple, robust scroll-snap carousel:
 *  - shows two cards per view (one on mobile), so cards never overlap,
 *  - keeps native horizontal scroll / swipe,
 *  - adds prev / next arrow buttons that scroll by one card,
 *  - respects prefers-reduced-motion (instant scroll).
 */
export default function Carousel({ items }: CarouselProps) {
  const scrollerRef = React.useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const [atStart, setAtStart] = React.useState(true)
  const [atEnd, setAtEnd] = React.useState(false)

  const updateEdges = React.useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    setAtStart(el.scrollLeft <= 1)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1)
  }, [])

  React.useEffect(() => {
    updateEdges()
  }, [updateEdges, items.length])

  const scrollByCards = (dir: 1 | -1) => {
    const el = scrollerRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>("[data-carousel-card]")
    const gap = 16
    const amount = card ? card.offsetWidth + gap : el.clientWidth / 2
    el.scrollBy({
      left: dir * amount,
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }

  const multiple = items.length > 1

  return (
    <div className="w-full">
      <div
        ref={scrollerRef}
        onScroll={updateEdges}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <article
            key={item.id}
            data-carousel-card
            className={cn(
              "flex shrink-0 basis-full snap-start flex-col justify-between overflow-hidden rounded-2xl border bg-card ring-1 transition-shadow duration-200 hover:shadow-sm sm:basis-[calc(50%-0.5rem)]",
              item.featured
                ? "border-amber-500/30 ring-amber-500/35"
                : "border-border ring-foreground/5"
            )}
          >
            <div className="flex w-full flex-col gap-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="grid size-9 place-items-center rounded-lg bg-muted text-foreground ring-1 ring-foreground/10">
                  {item.icon}
                </span>
                <div className="flex items-center gap-2">
                  {item.featured ? (
                    <span
                      className="inline-flex items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-700 dark:text-amber-300"
                      title="Flagship project"
                    >
                      <Star aria-hidden="true" className="size-3 fill-current" />
                      Flagship
                    </span>
                  ) : null}
                  {item.meta ? (
                    <span className="font-mono text-xs text-muted-foreground">
                      {item.meta}
                    </span>
                  ) : null}
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="text-base leading-snug font-semibold tracking-tight text-foreground">
                  {item.title}
                </h4>
                <p className="line-clamp-4 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
            {item.onReadMore ? (
              <div className="w-full p-5 pt-0">
                <button
                  type="button"
                  onClick={item.onReadMore}
                  className="inline-flex items-center gap-1 rounded-md text-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Read more
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </article>
        ))}
      </div>

      {multiple ? (
        <div className="mt-4 flex items-center justify-end gap-2">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            aria-label="Previous projects"
            disabled={atStart}
            onClick={() => scrollByCards(-1)}
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            aria-label="Next projects"
            disabled={atEnd}
            onClick={() => scrollByCards(1)}
          >
            <ChevronRight />
          </Button>
        </div>
      ) : null}
    </div>
  )
}
