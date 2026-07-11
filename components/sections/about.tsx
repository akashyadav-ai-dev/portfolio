import { profile } from "@/lib/profile"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl scroll-mt-24 px-5 py-20 sm:py-28"
    >
      <SectionHeading
        eyebrow="About"
        title="Engineer, by detail and by default."
        description="A quick snapshot of how I work and what I care about."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal delay={80} className="flex max-w-prose flex-col gap-4">
          {profile.aboutParagraphs.map((para, i) => (
            <p
              key={i}
              className="text-pretty text-lg leading-relaxed text-foreground/80"
            >
              {para}
            </p>
          ))}
        </Reveal>

        <Reveal delay={160}>
          <dl className="grid grid-cols-2 gap-3">
            {profile.highlights.map((h) => (
              <div
                key={h.label}
                className="flex flex-col-reverse gap-1 rounded-xl bg-muted/30 p-5 ring-1 ring-foreground/10"
              >
                <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                  {h.label}
                </dt>
                <dd className="text-3xl font-semibold tracking-tight tabular-nums">
                  {h.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
