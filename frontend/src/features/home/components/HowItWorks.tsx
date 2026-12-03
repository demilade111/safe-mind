import arrival from "@/assets/journey-arrival.webp"
import distance from "@/assets/journey-distance.webp"
import night from "@/assets/journey-night.webp"

const moments = [
  {
    when: "Week 1",
    image: arrival,
    alt: "A plane parked at an airport gate",
    title: "You land",
    body: "New phone plan, new bank, new accent to decode. Tell us where you are from and where you study, and choose the name people will see.",
    product: "Private profile",
  },
  {
    when: "Week 4",
    image: distance,
    alt: "Calm open water at dusk stretching to the horizon",
    title: "Home starts to feel far",
    body: "Calls get harder to time across zones. We match you with a mentor using home country, university, program and arrival year, weighted 40/20/20/20.",
    product: "Cultural peer match",
  },
  {
    when: "Week 6",
    image: night,
    alt: "An old stone bridge in an unfamiliar city at dusk",
    title: "The first long night",
    body: "Message your mentor anonymously, log a 30-second mood check-in, or open the crisis line for where you are and back home.",
    product: "Chat, check-in, crisis line",
  },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 lg:py-28">
      <div className="section-shell">
        <div className="max-w-2xl">
          <h2 className="text-balance text-4xl leading-tight text-ink sm:text-5xl">The first term, and where we fit in</h2>
          <p className="mt-4 text-lg leading-8 text-ink-muted">
            Most new students do not need a therapist in week one. They need someone who
            recognises the feeling.
          </p>
        </div>

        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {moments.map((moment) => (
            <li key={moment.when}>
              <img
                src={moment.image}
                alt={moment.alt}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <p className="mt-5 text-sm font-semibold text-primary">{moment.when}</p>
              <h3 className="mt-1 text-2xl text-ink">{moment.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-ink-muted">{moment.body}</p>
              <p className="mt-4 border-t border-stone-200 pt-3 text-sm font-semibold text-ink">{moment.product}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HowItWorks
