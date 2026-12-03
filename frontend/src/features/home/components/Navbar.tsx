import { LogoMark } from "@/shared/ui/LogoMark"

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-surface/90 backdrop-blur-xl">
      <div className="section-shell flex h-[4.5rem] items-center justify-between">
        <a href="#" className="flex items-center gap-3" aria-label="Safe Mind home">
          <LogoMark />
          <div>
            <span className="font-display text-xl font-bold leading-none text-primary-dark">
              Safe Mind
            </span>
            <span className="ml-2 hidden text-[10px] font-bold uppercase tracking-[0.18em] text-ink-muted sm:inline">
              You belong here
            </span>
          </div>
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          <a className="nav-link" href="#how-it-works">How it works</a>
          <a className="nav-link" href="#support">Support</a>
          <a className="nav-link" href="#story">Our story</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href="/login" className="hidden px-4 py-2 text-sm font-bold text-primary-dark sm:block">
            Log in
          </a>
          <a href="/signup" className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark">
            Join Safe Mind
          </a>
        </div>
      </div>
    </header>
  )
}

export default Navbar
