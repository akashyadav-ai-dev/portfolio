"use client"

import * as React from "react"
import {
  ArrowUpRight,
  AudioLines,
  Calculator,
  CalendarCheck,
  ChartColumn,
  Clapperboard,
  ClipboardCheck,
  Database,
  FileCheck,
  Landmark,
  LayoutGrid,
  MailPlus,
  MessageSquareHeart,
  MessagesSquare,
  Network,
  NotebookText,
  ScanSearch,
  SearchCode,
  TicketCheck,
  Trophy,
  Workflow,
  Star,
  Users,
  Globe,
  Scissors,
  GraduationCap,
  Mic,
  Building2,
  Video,
  type LucideIcon,
} from "lucide-react"

import { type Project } from "@/lib/profile"
import { withBasePath } from "@/lib/base-path"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

// Resolve a project's monochrome glyph from its `iconHint`. Hint names mirror
// lucide-react icon names; a couple map to the closest icon that exists in
// lucide v1.17 (BarChart3 → ChartColumn, FileAudio → AudioLines).
const ICON_BY_HINT: Record<string, LucideIcon> = {
  TicketCheck,
  MessagesSquare,
  SearchCode,
  MailPlus,
  NotebookText,
  ClipboardCheck,
  BarChart3: ChartColumn,
  MessageSquareHeart,
  Workflow,
  Clapperboard,
  FileAudio: AudioLines,
  AudioLines,
  LayoutGrid,
  Network,
  Database,
  Landmark,
  ScanSearch,
  Calculator,
  CalendarCheck,
  Trophy,
  FileCheck,
  Users,
  Globe,
  Scissors,
  GraduationCap,
  Mic,
  Building2,
  Video,
}

// Fallback for any project without an `iconHint` (e.g. older entries).
const ICON_BY_TITLE: Record<string, LucideIcon> = {}

export function getProjectIcon(project: Project): LucideIcon {
  if (project.iconHint && ICON_BY_HINT[project.iconHint]) {
    return ICON_BY_HINT[project.iconHint]
  }
  return ICON_BY_TITLE[project.title] ?? LayoutGrid
}

export function ProjectFeaturedBadge({
  className,
  compact = false,
}: {
  className?: string
  compact?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/10 font-medium text-amber-700 dark:text-amber-300",
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs",
        className
      )}
      title="Flagship project"
    >
      <Star
        aria-hidden="true"
        className={compact ? "size-3 fill-current" : "size-3.5 fill-current"}
      />
      {!compact ? (
        <>
          <span>Flagship</span>
          <Trophy aria-hidden="true" className="size-3.5 opacity-80" />
        </>
      ) : null}
      <span className="sr-only">Flagship project</span>
    </span>
  )
}

export function ProjectCover({
  Icon,
  index,
  className,
  image,
  alt,
}: {
  Icon: LucideIcon
  index?: number
  className?: string
  image?: string
  alt?: string
}) {
  const [imageOk, setImageOk] = React.useState(true)
  const showImage = Boolean(image) && imageOk

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-muted/70 to-background ring-1 ring-foreground/10",
        className
      )}
    >
      {/* Subtle grayscale photo backdrop — kept low-contrast and masked so it
          reads as texture within the monochrome theme rather than competing
          with the foreground. Falls back to the icon-only cover on error. */}
      {showImage ? (
        <img
          src={withBasePath(image!)}
          alt={alt ?? ""}
          loading="lazy"
          decoding="async"
          onError={() => setImageOk(false)}
          className="absolute inset-0 size-full object-cover opacity-25 grayscale transition-transform duration-500 group-hover/card:scale-105 dark:opacity-30 [mask-image:radial-gradient(ellipse_85%_85%_at_50%_40%,#000,transparent)]"
        />
      ) : null}
      <div
        className={cn(
          "bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,#000,transparent)]",
          showImage && "opacity-25"
        )}
      />
      <Icon
        aria-hidden="true"
        className="relative size-9 text-foreground/40 transition-transform duration-300 group-hover/card:scale-110"
      />
      {typeof index === "number" ? (
        <span className="absolute top-3 right-3 font-mono text-xs text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
      ) : null}
    </div>
  )
}

/**
 * The full detail body for a project — highlights, resilience and stack.
 * Must be rendered inside a <Dialog> (it uses DialogTitle/DialogDescription).
 */
export function ProjectDetailBody({ project }: { project: Project }) {
  const Icon = getProjectIcon(project)
  return (
    <ScrollArea className="[&>[data-slot=scroll-area-viewport]]:max-h-[85vh]">
      <div className="flex flex-col gap-6 p-5 sm:p-6">
        <ProjectCover
          Icon={Icon}
          image={project.image}
          alt={project.imageAlt}
          className="aspect-[16/7] rounded-lg"
        />

        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs tracking-wide font-medium text-foreground/70">
            {project.org}
          </span>
          <DialogTitle className="text-xl font-semibold tracking-tight sm:text-2xl">
            {project.title}
          </DialogTitle>
          <div className="flex flex-wrap items-center gap-2">
            {project.featured ? <ProjectFeaturedBadge /> : null}
            {project.role ? (
              <Badge
                variant="outline"
                className="rounded-full border-foreground/30 font-normal text-foreground"
              >
                {project.role}
              </Badge>
            ) : null}
            {project.metric ? (
              <Badge variant="secondary" className="rounded-md font-normal">
                {project.metric}
              </Badge>
            ) : null}
          </div>
        </div>

        <DialogDescription className="text-pretty text-sm leading-relaxed text-muted-foreground">
          {project.longDescription ?? project.description}
        </DialogDescription>

        {project.highlights && project.highlights.length > 0 ? (
          <div className="flex flex-col gap-4">
            <Separator />
            <h4 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Major development work
            </h4>
            <ul className="grid list-none gap-4 sm:grid-cols-2">
              {project.highlights.map((highlight) => (
                <li key={highlight.title} className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-foreground">
                    {highlight.title}
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {highlight.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {project.resilience && project.resilience.length > 0 ? (
          <div className="flex flex-col gap-4">
            <Separator />
            <h4 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Problem-solving &amp; resilience
            </h4>
            <ul className="flex list-none flex-col gap-2">
              {project.resilience.map((note) => (
                <li
                  key={note.slice(0, 48)}
                  className="relative pl-5 text-sm leading-relaxed text-muted-foreground before:absolute before:top-2.5 before:left-0 before:size-1.5 before:rounded-full before:bg-foreground/30"
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="flex flex-col gap-4">
          <Separator />
          <h4 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Stack
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="rounded-md font-normal text-muted-foreground"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {project.link ? (
          <a
            href={project.link.href}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex w-fit items-center gap-1 rounded-sm text-sm font-medium text-foreground underline-offset-4 hover:underline"
          >
            {project.link.label}
            <ArrowUpRight aria-hidden="true" className="size-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
      </div>
    </ScrollArea>
  )
}

/**
 * A controlled project-detail dialog. Pass the currently selected project
 * (or null) plus open state. Shared by the Projects gallery and the
 * Experience carousels so every entry point reuses the same detail UI.
 */
export function ProjectDetailDialog({
  project,
  open,
  onOpenChange,
}: {
  project: Project | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {project ? (
        <DialogContent
          showCloseButton
          className="gap-0 overflow-hidden p-0 sm:max-w-2xl"
        >
          <ProjectDetailBody project={project} />
        </DialogContent>
      ) : null}
    </Dialog>
  )
}
