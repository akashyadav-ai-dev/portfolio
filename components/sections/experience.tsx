"use client"

import * as React from "react"
import { ChevronDown, MapPin } from "lucide-react"

import { experiencesWithProjects, type Project } from "@/lib/profile"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import Carousel, { type CarouselItem } from "@/components/reactbits/Carousel"
import {
  ProjectDetailDialog,
  getProjectIcon,
} from "@/components/project-detail"

function ExperienceCard({
  exp,
  index,
  onReadMore,
}: {
  exp: (typeof experiencesWithProjects)[number]
  index: number
  onReadMore: (project: Project) => void
}) {
  const projects = exp.projects ?? []
  const hasProjects = projects.length > 0
  const [expanded, setExpanded] = React.useState(false)
  const carouselId = `experience-projects-${index}`

  const carouselItems: CarouselItem[] = projects.map((project, i) => {
    const Icon = getProjectIcon(project)
    return {
      id: i,
      title: project.title,
      description: project.description,
      meta: project.metric,
      featured: project.featured,
      icon: <Icon className="size-4" aria-hidden="true" />,
      onReadMore: () => onReadMore(project),
    }
  })

  return (
    <article
      id={exp.anchor}
      className="scroll-mt-24 rounded-3xl border border-border bg-card p-6 ring-1 ring-foreground/10 shadow-sm transition-all duration-300 hover:ring-foreground/20 hover:shadow-md motion-safe:hover:-translate-y-0.5 target:border-amber-500/40 target:ring-amber-500/35 sm:p-8"
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                {exp.company}
              </h3>
              {exp.current ? (
                <Badge
                  variant="outline"
                  className="rounded-full border-foreground/30 font-normal text-foreground"
                >
                  Current
                </Badge>
              ) : null}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{exp.role}</span>
              {exp.type ? <span>{"  ·  "}{exp.type}</span> : null}
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin aria-hidden="true" className="size-3.5" />
              {exp.location}
            </p>
            {exp.concurrentNote ? (
              <Badge
                variant="outline"
                className="mt-1 w-fit rounded-full font-normal text-muted-foreground"
              >
                {exp.concurrentNote}
              </Badge>
            ) : null}
          </div>

          <time
            dateTime={exp.startDate}
            className="font-mono text-xs tracking-wide text-muted-foreground sm:text-right"
          >
            {exp.period}
          </time>
        </div>

        {exp.summary ? (
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            {exp.summary}
          </p>
        ) : null}

        <ul className="flex list-none flex-col gap-2">
          {exp.points.map((point) => (
            <li
              key={point.slice(0, 48)}
              className="relative pl-5 text-sm leading-relaxed text-muted-foreground before:absolute before:top-2.5 before:left-0 before:size-1.5 before:rounded-full before:bg-foreground/30"
            >
              {point}
            </li>
          ))}
        </ul>

        {exp.stack ? (
          <div className="flex flex-wrap gap-1.5">
            {exp.stack.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="rounded-md font-normal text-muted-foreground"
              >
                {tech}
              </Badge>
            ))}
          </div>
        ) : null}

        {hasProjects ? (
          <div className="flex flex-col gap-4">
            <Button
              variant="outline"
              size="sm"
              className="w-fit rounded-full"
              aria-expanded={expanded}
              aria-controls={carouselId}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded
                ? "Hide projects"
                : `View ${projects.length} project${projects.length > 1 ? "s" : ""}`}
              <ChevronDown
                data-icon="inline-end"
                className={cn(
                  "transition-transform duration-300",
                  expanded && "rotate-180"
                )}
              />
            </Button>

            {expanded ? (
              <div
                id={carouselId}
                className="motion-safe:animate-[fade-up_0.4s_ease-out_both]"
              >
                <Carousel items={carouselItems} loop={projects.length > 1} />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  )
}

const EXPERIENCE_ANCHORS = new Set(
  experiencesWithProjects.map((exp) => exp.anchor)
)

function scrollToExperienceAnchor(anchor: string, behavior: ScrollBehavior = "smooth") {
  const el = document.getElementById(anchor)
  if (!el) return
  el.scrollIntoView({ behavior, block: "start" })
}

export function Experience() {
  const [selected, setSelected] = React.useState<Project | null>(null)
  const [open, setOpen] = React.useState(false)

  const handleReadMore = React.useCallback((project: Project) => {
    setSelected(project)
    setOpen(true)
  }, [])

  React.useEffect(() => {
    const syncHash = (behavior: ScrollBehavior = "smooth") => {
      const anchor = window.location.hash.replace(/^#/, "")
      if (!EXPERIENCE_ANCHORS.has(anchor)) return
      scrollToExperienceAnchor(anchor, behavior)
    }

    const onHashChange = () => syncHash("smooth")
    window.addEventListener("hashchange", onHashChange)

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const splashDelay = prefersReduced ? 750 : 2050
    const initialTimer = window.setTimeout(
      () => syncHash(prefersReduced ? "auto" : "smooth"),
      splashDelay
    )

    return () => {
      window.removeEventListener("hashchange", onHashChange)
      window.clearTimeout(initialTimer)
    }
  }, [])

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-y border-border bg-muted/20"
    >
      <div className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="A track record of shipping."
            description="From a production payroll-and-payments platform to multi-tenant AI SaaS and autonomous AI products — and each role expands to flip through the work it shipped."
          />
        </Reveal>

        <div className="mt-12 flex flex-col gap-6 sm:gap-8">
          {experiencesWithProjects.map((exp, i) => (
            <Reveal key={`${exp.company}-${i}`} delay={i * 60}>
              <ExperienceCard
                exp={exp}
                index={i}
                onReadMore={handleReadMore}
              />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectDetailDialog
        project={selected}
        open={open}
        onOpenChange={setOpen}
      />
    </section>
  )
}
