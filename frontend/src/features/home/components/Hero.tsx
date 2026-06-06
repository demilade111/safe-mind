function Hero() {
  return (
    <section className="bg-surface px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
          No international student should face this alone
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-muted sm:text-xl">
          Connect with a peer mentor from your home country, track your wellbeing daily, and get
          support in your language — in minutes, not weeks.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            className="w-full rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-white sm:w-auto"
          >
            Find Your Match
          </button>
          <button
            type="button"
            className="w-full rounded-lg border border-primary px-8 py-3 text-sm font-semibold text-primary sm:w-auto"
          >
            See How It Works
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
