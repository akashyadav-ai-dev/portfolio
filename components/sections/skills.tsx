import { Brain, Server, Database, Cloud, Wrench, Users } from "lucide-react"

import { skillGroups } from "@/lib/profile"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

const icons = [Brain, Server, Database, Cloud, Wrench, Users]

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-y border-border bg-muted/20"
    >
      <div className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Capabilities"
          title="The toolkit."
          description="A blend of applied AI, robust backends and data engineering — picked up across multiple product teams and put to production use."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={group.title} delay={(i % 3) * 60}>
                <Card className="h-full transition-colors hover:ring-foreground/20">
                  <CardHeader>
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-foreground ring-1 ring-foreground/5">
                        <Icon aria-hidden="true" className="size-4.5" />
                      </span>
                      <CardTitle>{group.title}</CardTitle>
                    </div>
                    <CardDescription className="mt-2">
                      {group.blurb}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="rounded-md font-normal text-muted-foreground"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
