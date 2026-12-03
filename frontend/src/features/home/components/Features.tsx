import { ChatIcon, GlobeIcon, LocationIcon, MoodIcon, ShieldIcon } from "@/shared/ui/icons"

const moodOptions = ["Very low", "Low", "Okay", "Good", "Great"]

function Features() {
  return (
    <section id="support" className="bg-[#f1efe8] py-24 lg:py-32">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-label justify-center">A softer place to land</p>
          <h2 className="mt-4 text-balance text-4xl leading-tight text-ink sm:text-5xl">
            Support shaped around the international student experience
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-ink-muted">
            Not a counselor directory. A private, culturally aware support system for the everyday
            moments that can feel heavier when you are far from home.
          </p>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-12">
          <article className="feature-card overflow-hidden bg-primary-dark text-white lg:col-span-7">
            <div className="grid h-full gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="flex flex-col justify-between">
                <div>
                  <span className="feature-icon bg-white/10 text-white">
                    <GlobeIcon className="h-6 w-6" />
                  </span>
                  <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                    Cultural peer matching
                  </p>
                  <h3 className="mt-3 text-3xl text-white">More than a shared language</h3>
                  <p className="mt-4 text-sm leading-7 text-white/65">
                    Connect with someone who understands the food you miss, the family expectations
                    you carry, and what it took to move abroad.
                  </p>
                </div>
                <p className="mt-8 text-sm font-semibold text-white/85">
                  Country 40% · University 20% · Program 20% · Arrival year 20%
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-white p-5 text-ink shadow-2xl shadow-black/10">
                <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d89a65] font-bold text-white">
                      T
                    </span>
                    <div>
                      <p className="font-bold">Tobi</p>
                      <p className="text-xs text-ink-muted">Peer mentor · 2 years abroad</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary">
                    92% match
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {["Nigeria", "Manchester", "Postgraduate", "English · Yoruba"].map((item) => (
                    <span key={item} className="rounded-xl bg-surface-warm px-3 py-3 text-xs font-semibold">
                      {item}
                    </span>
                  ))}
                </div>
                <button type="button" className="mt-5 w-full rounded-xl bg-primary py-3 text-sm font-bold text-white">
                  Meet your match
                </button>
              </div>
            </div>
          </article>

          <article className="feature-card bg-[#e6c5ad] lg:col-span-5">
            <span className="feature-icon bg-white/55 text-primary-dark">
              <ChatIcon className="h-6 w-6" />
            </span>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-primary-dark/65">
              Anonymous safe chat
            </p>
            <h3 className="mt-3 text-3xl text-primary-dark">Say what is hard to say</h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-primary-dark/70">
              Use a display name. Share only what feels safe. Your conversation starts with context,
              not judgment.
            </p>
            <div className="mt-8 space-y-3">
              <div className="mr-10 rounded-2xl rounded-bl-sm bg-white/65 px-4 py-3 text-sm text-primary-dark">
                I thought I was the only one struggling to settle in.
              </div>
              <div className="ml-10 rounded-2xl rounded-br-sm bg-primary-dark px-4 py-3 text-sm text-white">
                You’re not. My first semester felt exactly like that.
              </div>
            </div>
          </article>

          <article className="feature-card bg-white lg:col-span-5">
            <span className="feature-icon bg-accent-light text-primary-dark">
              <MoodIcon className="h-6 w-6" />
            </span>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              Daily mood check-in
            </p>
            <h3 className="mt-3 text-3xl text-ink">Thirty seconds for yourself</h3>
            <p className="mt-4 text-sm leading-7 text-ink-muted">
              Notice patterns gently, one day at a time. Add a private note when words are useful.
            </p>
            <div className="mt-8 grid grid-cols-5 gap-2">
              {moodOptions.map((mood, index) => (
                <div key={mood} className={`rounded-xl p-2 text-center ${index === 3 ? "bg-primary-light ring-2 ring-primary" : "bg-surface-warm"}`}>
                  <span
                    className={`mx-auto block rounded-full border-2 ${
                      index === 0
                        ? "h-2.5 w-2.5 border-stone-400"
                        : index === 1
                          ? "h-3 w-3 border-stone-400"
                          : index === 2
                            ? "h-3.5 w-3.5 border-stone-500"
                            : index === 3
                              ? "h-4 w-4 border-primary bg-primary/15"
                              : "h-[1.125rem] w-[1.125rem] border-primary bg-primary/25"
                    }`}
                  />
                  <span className="mt-1 block text-[9px] text-ink-muted">{mood}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="feature-card relative overflow-hidden bg-accent-light lg:col-span-7">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border-[38px] border-accent/20" />
            <div className="relative grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <span className="feature-icon bg-primary text-white">
                  <ShieldIcon className="h-6 w-6" />
                </span>
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  One-tap crisis support
                </p>
                <h3 className="mt-3 text-3xl text-ink">The right help, where you are</h3>
                <p className="mt-4 max-w-lg text-sm leading-7 text-ink-muted">
                  Safe Mind uses your country to surface the appropriate local crisis line without
                  making you search in an emergency.
                </p>
              </div>
              <div className="rounded-2xl border border-primary/10 bg-white/75 p-4 backdrop-blur">
                <div className="flex items-center gap-2 text-xs font-bold text-primary">
                  <LocationIcon className="h-4 w-4" />
                  Vancouver, Canada
                </div>
                <button type="button" className="mt-3 rounded-xl bg-[#b74c42] px-6 py-3 text-sm font-bold text-white">
                  Get crisis help
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Features
