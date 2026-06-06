function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <span className="text-lg font-bold text-primary">SafeMind</span>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-muted">
            Built for the student who had to figure it out alone.
          </p>
        </div>
        <p className="text-sm text-ink-muted">&copy; 2026 Safe Mind. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
