const steps = [
  {
    number: "1",
    title: "Create your profile",
    description: "Tell us your home country, university, and program.",
  },
  {
    number: "2",
    title: "Get matched",
    description: "We find a peer mentor from your home country within 60 seconds.",
  },
  {
    number: "3",
    title: "Start talking",
    description: "Chat anonymously, track your mood, get real support.",
  },
]

function HowItWorks() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold text-ink">How it works</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-stone-200 bg-surface p-8"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {step.number}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
