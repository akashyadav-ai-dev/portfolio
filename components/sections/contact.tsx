import { ArrowUpRight, Mail, ArrowUp, FileText } from "lucide-react"

import { profile, navItems } from "@/lib/profile"
import { Button } from "@/components/ui/button"
import { LinkedInIcon, GitHubIcon } from "@/components/icons"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border">
      <div className="relative mx-auto max-w-5xl overflow-hidden px-5 py-24 sm:py-32">
        <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_50%_60%_at_50%_50%,#000_30%,transparent_100%)]" />
        <Reveal className="relative flex flex-col items-center">
          <SectionHeading
            center
            eyebrow="Get in touch"
            title="Let's build something worth shipping."
            description="Open to engineering roles, AI products, and data-heavy systems — full-time, contract, or consulting. The fastest way to reach me is below."
          />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {profile.email ? (
              <Button
                size="lg"
                nativeButton={false}
                className="h-11 rounded-full px-6 text-base"
                render={<a href={`mailto:${profile.email}`} />}
              >
                <Mail data-icon="inline-start" />
                Email me
              </Button>
            ) : (
              <Button
                size="lg"
                nativeButton={false}
                className="h-11 rounded-full px-6 text-base"
                render={
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                  />
                }
              >
                <LinkedInIcon data-icon="inline-start" />
                Connect on LinkedIn
                <ArrowUpRight data-icon="inline-end" />
                <span className="sr-only"> (opens in a new tab)</span>
              </Button>
            )}

            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              className="h-11 rounded-full px-6 text-base"
              render={
                profile.resumeUrl ? (
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  />
                ) : (
                  <a href="#projects" />
                )
              }
            >
              <FileText data-icon="inline-start" />
              {profile.resumeUrl ? "Download résumé" : "View selected work"}
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-2">
            {profile.github ? (
              <Button
                variant="ghost"
                size="icon"
                nativeButton={false}
                aria-label="GitHub (opens in a new tab)"
                render={
                  <a href={profile.github} target="_blank" rel="noreferrer noopener" />
                }
              >
                <GitHubIcon className="size-4" />
              </Button>
            ) : null}
            {profile.email ? (
              <Button
                variant="ghost"
                size="icon"
                nativeButton={false}
                aria-label="Email"
                render={<a href={`mailto:${profile.email}`} />}
              >
                <Mail className="size-4" />
              </Button>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/20">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-5 py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div className="flex flex-col gap-2">
            <a
              href="#top"
              className="flex w-fit items-center gap-2 rounded-full text-base font-semibold tracking-tight"
            >
              <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                AY
              </span>
              {profile.name}
            </a>
            <p className="max-w-xs text-sm text-muted-foreground">
              {profile.title} · {profile.location}
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-6 gap-y-2 text-xs tracking-wider text-muted-foreground uppercase sm:justify-end"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-sm transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon"
              nativeButton={false}
              aria-label="Akash Yadav on LinkedIn (opens in a new tab)"
              render={
                <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" />
              }
            >
              <LinkedInIcon className="size-4 text-muted-foreground/80" />
            </Button>
            {profile.github ? (
              <Button
                variant="ghost"
                size="icon"
                nativeButton={false}
                aria-label="Akash Yadav on GitHub (opens in a new tab)"
                render={
                  <a href={profile.github} target="_blank" rel="noreferrer noopener" />
                }
              >
                <GitHubIcon className="size-4 text-muted-foreground/80" />
              </Button>
            ) : null}
            {profile.email ? (
              <Button
                variant="ghost"
                size="icon"
                nativeButton={false}
                aria-label="Email Akash Yadav"
                render={<a href={`mailto:${profile.email}`} />}
              >
                <Mail className="size-4 text-muted-foreground/80" />
              </Button>
            ) : null}
            <Button
              variant="ghost"
              size="icon"
              nativeButton={false}
              aria-label="Back to top"
              render={<a href="#top" />}
            >
              <ArrowUp className="size-4 text-muted-foreground/80" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
