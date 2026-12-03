import { Link } from "react-router-dom"
import heroImage from "@/assets/safe-mind-peer-support.webp"
import { ArrowIcon } from "@/shared/ui/icons"

function Hero() {
  return (
    <section className="border-b border-primary/10 bg-surface">
      <div className="section-shell grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pb-24 lg:pt-20">
        <div>
          <p className="text-sm font-semibold text-primary">For international students, by people who did it first</p>
          <h1 className="mt-5 max-w-xl text-balance text-[2.75rem] leading-[1.02] text-ink sm:text-6xl">
            Talk to someone from home who already made the move.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-ink-muted">
            Safe Mind matches you with a peer mentor from your country, at your university, who has
            already lived through the first winter, the visa letters and the quiet weekends.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/signup" className="primary-button group">
              Find my peer
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a href="#how-it-works" className="px-2 py-3 text-sm font-bold text-primary-dark underline-offset-4 hover:underline">
              How matching works
            </a>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-primary/10 pt-6 text-sm">
            <div>
              <dt className="text-ink-muted">Matched on</dt>
              <dd className="mt-1 font-semibold text-ink">Country first</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Shown as</dt>
              <dd className="mt-1 font-semibold text-ink">Display name</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Costs</dt>
              <dd className="mt-1 font-semibold text-ink">Nothing</dd>
            </div>
          </dl>
        </div>

        <figure className="relative">
          <img
            src={heroImage}
            alt="A peer mentor and a new student talking over coffee in a campus lounge"
            className="aspect-[4/3] w-full rounded-[1.75rem] object-cover object-[58%_center] lg:aspect-[5/4]"
          />
          <figcaption className="mt-3 text-xs text-ink-muted">
            Peer mentors are students too. They listen and share what helped them; they are not therapists.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export default Hero
