const features = [
  {
    icon: "🌍",
    title: "Cultural Peer Matching",
    description: "Matched by home country, university, and program.",
  },
  {
    icon: "💬",
    title: "Anonymous Safe Chat",
    description: "Use a nickname, no real name needed.",
  },
  {
    icon: "📊",
    title: "Daily Mood Check-In",
    description: "30-second check-in to track how you are really feeling.",
  },
  {
    icon: "🆘",
    title: "Crisis Support",
    description: "One tap to reach your local crisis line, wherever you are.",
  },
]

function Features() {
  return (
    <section className="bg-surface px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold text-ink">Built for students like you</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl bg-primary-light p-8"
            >
              <span className="text-3xl">{feature.icon}</span>
              <h3 className="mt-4 text-lg font-bold text-ink">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
