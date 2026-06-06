function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <span className="text-xl font-bold text-primary">SafeMind</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-lg border border-primary px-5 py-2 text-sm font-medium text-primary"
          >
            Login
          </button>
          <button
            type="button"
            className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white"
          >
            Sign Up
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
