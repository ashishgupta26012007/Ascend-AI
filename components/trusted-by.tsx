const LOGOS = ['Stanford', 'MIT Media Lab', 'Northwind', 'Vertex Labs', 'Quantia', 'Berkeley', 'Helios']

export function TrustedBy() {
  return (
    <section className="border-y border-border py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by learners and teams at leading universities & companies
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {LOGOS.map((logo) => (
            <span
              key={logo}
              className="font-display text-lg font-semibold text-muted-foreground/70 transition-colors hover:text-foreground"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
