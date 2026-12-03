import { Link } from "react-router-dom"
import heroImage from "@/assets/safe-mind-peer-support.webp"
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

        <section id="story" className="bg-white py-24 lg:py-32">
          <div className="section-shell">
            <div className="grid overflow-hidden rounded-[2rem] bg-[#192f27] lg:grid-cols-2">
              <div className="relative min-h-[360px] lg:min-h-[560px]">
                <img
                  src={heroImage}
                  alt="Peer mentor listening to an international student"
                  className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent" />
                <span className="absolute bottom-6 left-6 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-primary-dark">
                  Peer support, not clinical care
                </span>
              </div>
              <div className="flex flex-col justify-center px-8 py-14 sm:px-12 lg:px-16">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Why Safe Mind exists
                </p>
                <blockquote className="mt-6 font-display text-3xl leading-snug text-white sm:text-4xl">
                  “Sometimes you do not need to explain your whole culture before you can explain
                  how you feel.”
                </blockquote>
                <p className="mt-7 text-base leading-8 text-white/65">
                  Moving countries changes more than your address. Safe Mind gives international
                  students a first layer of human support through people who have lived a similar
                  journey.
                </p>
                <a href="#how-it-works" className="mt-9 flex items-center gap-2 text-sm font-bold text-white">
                  Discover our approach
                  <ArrowIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#e8b890] py-20">
          <div className="absolute -left-24 -top-32 h-72 w-72 rounded-full border-[50px] border-white/15" />
          <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full border-[55px] border-primary/10" />
          <div className="section-shell relative text-center">
            <p className="section-label justify-center">Your first step can be small</p>
            <h2 className="mx-auto mt-4 max-w-3xl text-balance text-4xl leading-tight text-primary-dark sm:text-5xl">
              Meet someone who already understands part of your story.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-primary-dark/70">
              Create your private profile and find a culturally relevant peer mentor when you are
              ready.
            </p>
            <Link to="/signup" className="primary-button mx-auto mt-8">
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
