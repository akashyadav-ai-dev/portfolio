import { GraduationCap, ArrowUpRight } from "lucide-react"

import { education, certifications } from "@/lib/profile"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-20 sm:py-28">
      <SectionHeading
        eyebrow="Education & Credentials"
        title="Foundations and continuous learning."
        description="A computer-science degree plus continuous upskilling across data and engineering."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <Reveal className="flex flex-col gap-4">
          {education.map((edu) => (
            <Card key={edu.school}>
              <CardHeader>
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-foreground ring-1 ring-foreground/5">
                    <GraduationCap aria-hidden="true" className="size-4.5" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <CardTitle className="text-base">{edu.school}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {edu.degree} · {edu.field}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {edu.period} · {edu.location}
                      {edu.score ? ` · ${edu.score}` : ""}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <ul className="flex flex-col gap-2">
                  {edu.details.map((d) => (
                    <li
                      key={d.slice(0, 48)}
                      className="relative pl-5 text-sm leading-relaxed text-muted-foreground before:absolute before:top-2.5 before:left-0 before:size-1.5 before:rounded-full before:bg-foreground/30"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
                {edu.activities ? (
                  <p className="text-xs text-muted-foreground">
                    <span className="text-foreground/70">Activities: </span>
                    {edu.activities}
                  </p>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </Reveal>

        <Reveal delay={120} className="flex flex-col gap-3">
          <h3 className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Licenses &amp; Certifications
            <span className="text-foreground/50">({certifications.length})</span>
          </h3>
          <ul className="flex flex-col gap-px overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
            {certifications.map((cert) => (
              <li key={cert.href}>
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Verify ${cert.name} on ${cert.issuer} (opens in a new tab)`}
                  className="group flex min-h-[3.25rem] items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-muted/50 focus-visible:bg-muted/50"
                >
                  <div className="flex min-w-0 flex-col">
                    <span className="line-clamp-1 text-sm font-medium">
                      {cert.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {cert.issuer} · {cert.date}
                    </span>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
