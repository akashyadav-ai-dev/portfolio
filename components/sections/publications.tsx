import { ArrowUpRight } from "lucide-react"

import { publications } from "@/lib/profile"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

export function Publications() {
  return (
    <section
      id="writing"
      className="scroll-mt-24 border-y border-border bg-muted/20"
    >
      <div className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Research & Writing"
          title="Published papers."
          description="Peer-reviewed work on data processing at scale and the trade-offs of modern front-end architecture."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {publications.map((pub, i) => (
            <Reveal key={pub.href} delay={i * 80}>
              <Card className="group flex h-full flex-col transition-all duration-200 hover:-translate-y-0.5 hover:ring-foreground/25 hover:shadow-sm">
                <CardHeader>
                  <span className="font-mono text-xs tracking-wide text-muted-foreground">
                    {pub.venue} · {pub.year}
                  </span>
                  <CardTitle className="mt-2 line-clamp-3">{pub.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-4">
                  <p className="line-clamp-4 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {pub.abstract}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    nativeButton={false}
                    className="w-fit rounded-full"
                    render={
                      <a
                        href={pub.href}
                        target="_blank"
                        rel="noreferrer noopener"
                      />
                    }
                  >
                    Read publication
                    <ArrowUpRight data-icon="inline-end" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </Button>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
