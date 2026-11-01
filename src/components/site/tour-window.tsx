export function TourWindow() {
  return (
    <section
      aria-label="Recorrido inmersivo"
      className="relative flex min-h-[90vh] items-end"
    >
      <div className="w-full bg-gradient-to-t from-primary/85 via-primary/30 to-transparent pt-48 pb-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-accent uppercase [text-shadow:0_1px_12px_rgba(11,31,58,0.9)]">
            Recorrido inmersivo
          </p>
          <p className="max-w-md font-display text-2xl font-semibold text-white sm:text-3xl [text-shadow:0_2px_24px_rgba(11,31,58,0.9)]">
            Desliza y recorre la casa antes de visitarla.
          </p>
        </div>
      </div>
    </section>
  )
}
