"use client"

import * as React from "react"
import { useReducedMotion } from "motion/react"
import { Maximize2, ChevronDown } from "lucide-react"

import {
  displayProjects,
  previewProjects,
  PREVIEW_PROJECTS_PER_ORG,
  projects,
  type Project,
} from "@/lib/profile"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import DomeGallery from "@/components/reactbits/DomeGallery"
import {
  ProjectCover,
  ProjectDetailDialog,
  ProjectFeaturedBadge,
  getProjectIcon,
} from "@/components/project-detail"

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

// Greedy word-wrap into at most `maxLines` lines of ~`maxChars` chars. A lone
// em-dash is merged back into the previous line so it never dangles.
function wrapTitle(title: string, maxChars: number, maxLines: number): string[] {
  const words = title.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let current = ""
  for (const word of words) {
    if (!current) {
      current = word
    } else if ((current + " " + word).length <= maxChars) {
      current += " " + word
    } else {
      lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)

  const merged: string[] = []
  for (const line of lines) {
    if (line === "—" && merged.length > 0) {
      merged[merged.length - 1] += " —"
    } else {
      merged.push(line)
    }
  }

  if (merged.length <= maxLines) return merged
  const kept = merged.slice(0, maxLines)
  kept[maxLines - 1] = kept[maxLines - 1].replace(/[\s—]+$/, "") + "…"
  return kept
}

// Truncate to a single line of at most `max` chars with an ellipsis.
function truncateLine(text: string, max: number): string {
  if (text.length <= max) return text
  return text.slice(0, max - 1).replace(/[\s—]+$/, "") + "…"
}

// One dome tile = one "major development work" highlight. The HIGHLIGHT title
// is the prominent, high-contrast white element (wrapped to a few lines); the
// parent project + org sit small beneath it. Self-contained monochrome SVG so
// it reads on both themes and when warped on the sphere.
function coverTile(highlightTitle: string, project: Project): string {
  const org = escapeXml(project.org.toUpperCase())
  const projLabel = escapeXml(truncateLine(project.title, 26))

  // Size the highlight title to its length so long ones still fit.
  const len = highlightTitle.length
  const fontSize = len <= 18 ? 60 : len <= 30 ? 52 : 45
  const usableWidth = 332 // 34px padding each side of the 400px tile
  const maxChars = Math.max(8, Math.floor(usableWidth / (fontSize * 0.54)))
  const lines = wrapTitle(highlightTitle, maxChars, 4)

  const lineHeight = Math.round(fontSize * 1.16)
  const blockHeight = lines.length * lineHeight
  // Center the title block in the upper region, above the project/org footer.
  const firstBaseline = Math.round(166 - blockHeight / 2 + fontSize * 0.8)

  const titleTspans = lines
    .map((line, i) => {
      const y = firstBaseline + i * lineHeight
      return `<text x="34" y="${y}" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif" font-size="${fontSize}" font-weight="700" fill="#ffffff" fill-opacity="0.96" letter-spacing="-0.5">${escapeXml(line)}</text>`
    })
    .join("\n  ")

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#242424"/>
      <stop offset="1" stop-color="#0b0b0b"/>
    </linearGradient>
    <pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.4" fill="#ffffff" fill-opacity="0.06"/>
    </pattern>
  </defs>
  <rect width="400" height="400" fill="url(#g)"/>
  <rect width="400" height="400" fill="url(#d)"/>
  <rect x="1" y="1" width="398" height="398" rx="10" fill="none" stroke="#ffffff" stroke-opacity="0.12"/>
  ${titleTspans}
  <line x1="34" y1="316" x2="96" y2="316" stroke="#ffffff" stroke-opacity="0.3" stroke-width="2.5"/>
  <text x="34" y="350" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif" font-size="26" font-weight="600" fill="#ffffff" fill-opacity="0.76">${projLabel}</text>
  <text x="34" y="378" font-family="ui-monospace, monospace" font-size="18" letter-spacing="1.5" fill="#ffffff" fill-opacity="0.52">${org}</text>
</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

// Flatten every project's highlights into individual "works", preserving order.
// Each entity maps back to its parent project so a tile can open that project's
// detail dialog. Projects without highlights fall back to a single title tile.
type DomeWork = { highlightTitle: string; project: Project }

const sortedProjects = displayProjects(projects)
const previewProjectsList = previewProjects(PREVIEW_PROJECTS_PER_ORG)

const domeWorks: DomeWork[] = sortedProjects.flatMap((project) => {
  const highlights = project.highlights ?? []
  if (highlights.length === 0) {
    return [{ highlightTitle: project.title, project }]
  }
  return highlights.map((highlight) => ({
    highlightTitle: highlight.title,
    project,
  }))
})

// Tracks a min-width media query on the client. Starts `false` so the server
// render and first client paint agree (no hydration mismatch); flips on once
// mounted if the viewport qualifies.
function useMinWidth(query: string) {
  const [matches, setMatches] = React.useState(false)
  React.useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener("change", onChange)
    return () => mql.removeEventListener("change", onChange)
  }, [query])
  return matches
}

export function Projects() {
  const reduceMotion = useReducedMotion()
  const isTabletUp = useMinWidth("(min-width: 640px)")
  const [selected, setSelected] = React.useState<Project | null>(null)
  const [open, setOpen] = React.useState(false)
  const [showAll, setShowAll] = React.useState(false)

  const hasMoreProjects = sortedProjects.length > previewProjectsList.length
  const visibleProjects = showAll ? sortedProjects : previewProjectsList

  const images = React.useMemo(
    () =>
      domeWorks.map((work) => ({
        src: coverTile(work.highlightTitle, work.project),
        alt: `${work.highlightTitle} — ${work.project.title} (${work.project.org})`,
      })),
    []
  )

  const showDome = !reduceMotion && isTabletUp

  const openProject = React.useCallback((project: Project) => {
    setSelected(project)
    setOpen(true)
  }, [])

  return (
    <section
      id="projects"
      className="mx-auto max-w-5xl scroll-mt-24 px-5 py-20 sm:py-28"
    >
      <Reveal>
        <SectionHeading
          eyebrow="Selected Work"
          title="Things I've built and shipped."
          description={
            showDome
              ? "Every tile in the dome is an individual piece of work shipped across these products. Below: two standouts per role — read more for the full catalog. Flagships are marked with a star."
              : "Two standouts per role below — read more for the full catalog. Flagship projects are marked with a star. Tap any card for the full story."
          }
        />
      </Reveal>

      {showDome ? (
        <Reveal className="mt-10">
          <div className="relative mx-auto h-[clamp(460px,78vh,820px)] w-full overflow-hidden rounded-3xl border border-border bg-muted/20">
            <DomeGallery
              images={images}
              grayscale={false}
              overlayBlurColor="var(--background)"
              fit={1.18}
              fitBasis="min"
              minRadius={820}
              segments={20}
              imageBorderRadius="16px"
              openedImageBorderRadius="16px"
              onTileClick={(i) => openProject(domeWorks[i].project)}
            />
            <span className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] tracking-wide text-muted-foreground backdrop-blur">
              Drag to explore · tap a tile for details
            </span>
          </div>
        </Reveal>
      ) : null}

      {/* Canonical, fully accessible list of projects — serves keyboard and
          assistive-tech users, reduced-motion, and any no-WebGL fallback. */}
      <div className="mt-12">
        <h3 className="mb-5 font-mono text-xs tracking-widest text-muted-foreground uppercase">
          {showAll ? "All projects" : "Selected projects"}
        </h3>
        <ul
          className={cn(
            "grid list-none gap-4 sm:grid-cols-2",
            showAll ? "lg:grid-cols-3" : "lg:grid-cols-4"
          )}
        >
          {visibleProjects.map((project, i) => {
            const Icon = getProjectIcon(project)
            return (
              <li key={project.title}>
                <button
                  type="button"
                  aria-label={`View details for ${project.title}`}
                  onClick={() => openProject(project)}
                  className={cn(
                    "group/card flex h-full w-full cursor-pointer flex-col gap-3 overflow-hidden rounded-xl bg-card p-4 text-left ring-1 transition-all duration-200 outline-none hover:-translate-y-0.5 hover:bg-muted/20 hover:shadow-sm focus-visible:ring-2 focus-visible:ring-ring",
                    project.featured
                      ? "ring-amber-500/40 hover:ring-amber-500/55"
                      : "ring-foreground/10 hover:ring-foreground/25"
                  )}
                >
                  <ProjectCover
                    Icon={Icon}
                    index={i}
                    image={project.image}
                    alt={project.imageAlt}
                    className="aspect-[16/9] rounded-lg"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-medium tracking-wide text-foreground/70">
                      {project.org}
                    </span>
                    {project.featured ? (
                      <ProjectFeaturedBadge compact />
                    ) : null}
                  </div>
                  <span className="text-base font-semibold tracking-tight">
                    {project.title}
                  </span>
                  {project.metric ? (
                    <Badge
                      variant="secondary"
                      className="w-fit rounded-md font-normal"
                    >
                      {project.metric}
                    </Badge>
                  ) : null}
                  <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-medium text-muted-foreground transition-colors group-hover/card:text-foreground">
                    View details
                    <Maximize2
                      aria-hidden="true"
                      className="size-3.5 transition-transform group-hover/card:scale-110"
                    />
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        {hasMoreProjects ? (
          <div className="mt-6 flex justify-center">
            <Button
              variant="outline"
              size="sm"
              className="rounded-full"
              aria-expanded={showAll}
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll
                ? "Show less"
                : `Read ${sortedProjects.length - previewProjectsList.length} more`}
              <ChevronDown
                data-icon="inline-end"
                className={cn(
                  "transition-transform duration-300",
                  showAll && "rotate-180"
                )}
              />
            </Button>
          </div>
        ) : null}
      </div>

      <ProjectDetailDialog
        project={selected}
        open={open}
        onOpenChange={setOpen}
      />
    </section>
  )
}
