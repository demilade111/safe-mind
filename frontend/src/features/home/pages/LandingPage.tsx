import { Link } from "react-router-dom"
import Features from "../components/Features"
import Footer from "../components/Footer"
import Hero from "../components/Hero"
import HowItWorks from "../components/HowItWorks"
import Navbar from "../components/Navbar"
import NeedsChooser from "../components/NeedsChooser"
import { ArrowIcon } from "@/shared/ui/icons"

function LandingPage() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main>
        <Hero />
        <NeedsChooser />
        <HowItWorks />
        <Features />

        <section id="story" className="bg-primary-dark py-20 text-white lg:py-28">
          <div className="section-shell grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <blockquote className="font-display text-3xl leading-snug sm:text-[2.6rem] sm:leading-[1.2]">
              “Sometimes you do not need to explain your whole culture before you can explain how
              you feel.”
            </blockquote>
            <div className="space-y-5 text-base leading-7 text-white/70">
              <p>
                Safe Mind started from a simple observation: international students rarely reach for
                campus counselling first. They reach for someone who sounds like home.
              </p>
              <p>
                So the product is built around that person, with professional counselling and crisis
                lines one tap away when peer support is not enough.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#efe4d6] py-20">
          <div className="section-shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-balance text-3xl leading-tight text-primary-dark sm:text-4xl">
                Your first step can be small. Make a profile and see who is out there.
              </h2>
              <p className="mt-3 text-base text-primary-dark/70">
                No real name shown, no payment, and you can delete everything from Settings.
              </p>
            </div>
            <Link to="/signup" className="primary-button shrink-0">
              Find my peer
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
