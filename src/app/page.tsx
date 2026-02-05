'use client'

import Hero from '@/components/Hero'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import Benefits from '@/components/Benefits'
import Pricing from '@/components/Pricing'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <Features />
      <HowItWorks />
      <Benefits />
      <Pricing />
      <Footer />
    </main>
  )
}
