import { LogoMark } from "@/shared/ui/LogoMark"

function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="section-shell py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_0.7fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark />
              <span className="font-display text-2xl">Safe Mind</span>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
              Culturally aware peer support and everyday wellness tools for international students
              building a life far from home.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/35">Explore</p>
            <div className="mt-5 space-y-3 text-sm text-white/65">
              <a className="block hover:text-white" href="#how-it-works">How it works</a>
              <a className="block hover:text-white" href="#support">Support tools</a>
              <a className="block hover:text-white" href="#story">Why Safe Mind</a>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/35">Important</p>
            <p className="mt-5 text-sm leading-7 text-white/65">
              Safe Mind offers peer support and is not a replacement for professional clinical care
              or emergency services.
            </p>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Safe Mind. You belong here.</p>
          <p>Privacy · Safety · Accessibility</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
