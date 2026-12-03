import { Link } from "react-router-dom"
import { useCrisisModal } from "@/features/crisis"
import { LogoMark } from "@/shared/ui/LogoMark"

function Navbar() {
  const openCrisis = useCrisisModal((s) => s.open)

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-surface/90 backdrop-blur-xl">
      <div className="section-shell flex h-[4.5rem] items-center justify-between">
        <a href="#" className="flex items-center gap-3" aria-label="Safe Mind home">
          <LogoMark />
          <div>
            <span className="whitespace-nowrap font-display text-lg font-bold leading-none text-primary-dark sm:text-xl">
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
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={openCrisis}
            className="whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-bold text-red-700 transition hover:bg-red-50"
          >
            Get help
          </button>
          <Link to="/login" className="hidden px-4 py-2 text-sm font-bold text-primary-dark sm:block">
            Log in
          </Link>
          <Link to="/signup" className="whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark sm:px-5">
            <span className="sm:hidden">Join</span>
            <span className="hidden sm:inline">Join Safe Mind</span>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Navbar
