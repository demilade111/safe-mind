import { Link } from "react-router-dom"
import heroImage from "@/assets/safe-mind-peer-support.webp"
import { ArrowIcon, CheckIcon, ChatIcon, GlobeIcon, MoodIcon } from "@/shared/ui/icons"

const matchDetails = [
  { label: "Home country", value: "Nigeria", score: "40%" },
  { label: "University", value: "Manchester", score: "20%" },
  { label: "Program", value: "Postgraduate", score: "20%" },
]

function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden">
      <div className="section-shell relative pb-16 pt-12 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <div className="relative z-10">
            <div className="eyebrow">
              <GlobeIcon className="h-4 w-4" />
              Made for life between cultures
            </div>
            <h1 className="mt-7 max-w-2xl text-balance text-[2.9rem] leading-[0.98] text-ink sm:text-6xl lg:text-[4.65rem]">
              Feel at home,
              <span className="block text-primary">even when you’re far from it.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-ink-muted">
              Safe Mind connects international students with peer mentors who understand their
              culture, campus, and the quiet weight of starting over somewhere new.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/signup" className="primary-button group">
                Find my peer
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href="#how-it-works" className="secondary-button">
                See how it works
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-muted">
              <span className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-primary" />
                Display name only
              </span>
              <span className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-primary" />
                Private by design
              </span>
              <span className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-primary" />
                Free to get started
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[720px]">
            <div className="absolute -left-14 top-14 hidden h-32 w-32 rounded-full bg-accent/30 blur-3xl lg:block" />
            <div className="image-frame relative overflow-hidden rounded-[2rem]">
              <img
                src={heroImage}
                alt="Two international students talking together in a welcoming campus space"
                className="aspect-[4/3] w-full object-cover lg:aspect-[1.08/1]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/20 bg-primary-dark/80 px-5 py-4 text-white backdrop-blur-md">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                    A familiar perspective
                  </p>
                  <p className="mt-1 font-display text-xl">“I’ve been where you are.”</p>
                </div>
                <div className="flex -space-x-2">
                  <span className="avatar bg-[#d89a65]">A</span>
                  <span className="avatar bg-[#436f5a]">K</span>
                  <span className="avatar bg-[#d5b04c]">+</span>
                </div>
              </div>
            </div>

            <div className="floating-card -left-8 top-8 hidden w-56 lg:absolute lg:block">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <MoodIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-ink-muted">Today’s check-in</p>
                  <p className="text-sm font-bold text-ink">A little lighter</p>
                </div>
              </div>
              <div className="mt-4 flex items-end justify-between gap-2">
                {[1, 2, 3, 4, 5].map((level) => (
                  <span
                    key={level}
                    className={`flex h-7 flex-1 items-center justify-center rounded-lg text-[10px] font-bold ${
                      level === 3
                        ? "bg-primary text-white"
                        : "bg-surface-warm text-ink-muted"
                    }`}
                  >
                    {level}
                  </span>
                ))}
              </div>
            </div>

            <div className="floating-card -bottom-8 right-5 hidden w-72 lg:absolute lg:block">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                    <ChatIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-ink-muted">Your peer match</p>
                    <p className="text-sm font-bold text-ink">92% cultural fit</p>
                  </div>
                </div>
                <span className="status-dot" />
              </div>
              <div className="mt-4 space-y-2">
                {matchDetails.map((detail) => (
                  <div key={detail.label} className="flex items-center justify-between text-xs">
                    <span className="text-ink-muted">{detail.label}</span>
                    <span className="font-semibold text-ink">{detail.value}</span>
                    <span className="font-bold text-primary">{detail.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-6 border-t border-primary/10 pt-8 sm:grid-cols-3 lg:mt-28">
          <div>
            <p className="font-display text-2xl text-primary">Someone familiar</p>
            <p className="mt-2 max-w-xs text-sm leading-6 text-ink-muted">
              Match by country, university, program, and arrival year.
            </p>
          </div>
          <div>
            <p className="font-display text-2xl text-primary">Space to be honest</p>
            <p className="mt-2 max-w-xs text-sm leading-6 text-ink-muted">
              Talk with a display name and keep your real identity private.
            </p>
          </div>
          <div>
            <p className="font-display text-2xl text-primary">Support that travels</p>
            <p className="mt-2 max-w-xs text-sm leading-6 text-ink-muted">
              Mood check-ins and local crisis resources, wherever you study.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
