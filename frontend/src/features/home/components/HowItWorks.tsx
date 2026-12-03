import { ArrowIcon, ChatIcon, GlobeIcon, MoodIcon } from "@/shared/ui/icons"

const steps = [
  {
    number: "01",
    eyebrow: "Tell us about you",
    title: "Create a private profile",
    description:
      "Share your home country, university, program, and arrival year. Choose a display name for conversations.",
    Icon: GlobeIcon,
    accent: "bg-[#f3dcc8]",
  },
  {
    number: "02",
    eyebrow: "Meet your person",
    title: "Get a cultural peer match",
    description:
      "Our matching rules prioritize shared culture, campus life, study path, and a mentor who has already settled in.",
    Icon: ChatIcon,
    accent: "bg-primary-light",
  },
  {
    number: "03",
    eyebrow: "Take it one day at a time",
    title: "Talk and check in",
    description:
      "Start an anonymous chat when you are ready, then use the daily mood check-in to notice how you are doing.",
    Icon: MoodIcon,
    accent: "bg-accent-light",
  },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-24 lg:py-32">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div>
            <p className="section-label">How it works</p>
            <h2 className="mt-4 text-4xl leading-tight text-ink sm:text-5xl">
              Less explaining.
              <span className="block text-primary">More understanding.</span>
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-ink-muted lg:justify-self-end">
            Getting support should not feel like another complicated thing to navigate. Start small,
            stay private, and move at your own pace.
          </p>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {steps.map(({ number, eyebrow, title, description, Icon, accent }) => (
            <article key={number} className="step-card group">
              <div className="flex items-start justify-between">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accent}`}>
                  <Icon className="h-6 w-6 text-primary-dark" />
                </span>
                <span className="font-display text-5xl text-primary/10">{number}</span>
              </div>
              <p className="mt-10 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                {eyebrow}
              </p>
              <h3 className="mt-3 text-2xl text-ink">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-ink-muted">{description}</p>
              <div className="mt-8 flex items-center gap-2 text-sm font-bold text-primary">
                Learn about step {number}
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
