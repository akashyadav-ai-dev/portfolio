const proofPoints = [
  "5+ years shipping software",
  "100K+ AI training conversations",
  "MongoDB Innovators Program",
  "2 published papers",
]

export function Marquee() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-6 sm:justify-between">
        {proofPoints.map((point, i) => (
          <div key={point} className="flex items-center gap-8">
            {i > 0 ? (
              <span
                aria-hidden="true"
                className="hidden size-1 rounded-full bg-border sm:inline-block"
              />
            ) : null}
            <span className="font-mono text-xs tracking-wide text-muted-foreground">
              {point}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
