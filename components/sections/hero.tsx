import { ArrowUpRight, MapPin, FileText } from "lucide-react"

import { profile } from "@/lib/profile"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_100%_80%_at_50%_0%,#000_25%,transparent_72%)]" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-start px-5 pt-36 pb-20 sm:pt-44 sm:pb-28">
        <Badge
          variant="outline"
          className="mb-8 gap-1.5 rounded-full border-border bg-background/50 py-1 backdrop-blur motion-safe:animate-[fade-up_0.6s_ease-out_both]"
        >
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-foreground opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-1.5 rounded-full bg-foreground" />
          </span>
          Available for senior AI &amp; full-stack roles
        </Badge>

        <p className="mb-4 font-mono text-sm tracking-[0.18em] text-muted-foreground uppercase motion-safe:animate-[fade-up_0.6s_ease-out_both] [animation-delay:80ms]">
          {profile.title}
        </p>

        <h1 className="text-balance text-5xl font-bold tracking-[-0.03em] text-foreground motion-safe:animate-[fade-up_0.6s_ease-out_both] [animation-delay:140ms] sm:text-7xl lg:text-[5.5rem] lg:leading-[0.95]">
          {profile.name}
        </h1>

        <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/80 motion-safe:animate-[fade-up_0.6s_ease-out_both] [animation-delay:200ms] sm:text-xl">
          {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground motion-safe:animate-[fade-up_0.6s_ease-out_both] [animation-delay:260ms]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-4 opacity-70" />
            {profile.location}
          </span>
          <Dot />
          <span>Currently @ {profile.company}</span>
          <Dot />
          <span>{profile.experienceYears} experience</span>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 motion-safe:animate-[fade-up_0.6s_ease-out_both] [animation-delay:320ms]">
          <Button
            size="lg"
            nativeButton={false}
            className="h-11 rounded-full px-6 text-base"
            render={
              <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" />
            }
          >
            Connect on LinkedIn
            <ArrowUpRight data-icon="inline-end" />
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
          {profile.resumeUrl ? (
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              className="h-11 rounded-full px-6 text-base"
              render={
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer noopener" />
              }
            >
              <FileText data-icon="inline-start" />
              Download résumé
            </Button>
          ) : (
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              className="h-11 rounded-full px-6 text-base"
              render={<a href="#projects" />}
            >
              <FileText data-icon="inline-start" />
              View work
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}

function Dot() {
  return (
    <span
      aria-hidden="true"
      className="hidden h-1 w-1 rounded-full bg-border sm:inline-block"
    />
  )
}
