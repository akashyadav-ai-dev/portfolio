import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_100%_80%_at_50%_0%,#000_25%,transparent_72%)]" />
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 px-5">
        <span className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
          <span className="h-px w-6 bg-foreground/40" />
          404 — Not found
        </span>
        <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          This page took a wrong turn.
        </h1>
        <p className="max-w-md text-pretty text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
          get you back on track.
        </p>
        <Button
          size="lg"
          nativeButton={false}
          className="rounded-full"
          render={<Link href="/" />}
        >
          <ArrowLeft data-icon="inline-start" />
          Back to home
        </Button>
      </div>
    </main>
  )
}
