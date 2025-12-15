'use client'

import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
)

export default function Manifesto() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 selection:bg-neutral-900 selection:text-white">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 mix-blend-difference text-white">
        <div className="container mx-auto px-6 py-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium hover:underline decoration-1 underline-offset-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6">
        <div className="container mx-auto max-w-4xl">
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl sm:text-8xl font-bold tracking-tighter mb-24"
          >
            The Creator <br /> Sovereignty <br /> Manifesto
          </motion.h1>

          <div className="space-y-24 text-xl sm:text-2xl leading-relaxed font-light">
            <FadeIn>
              <p>
                The internet was promised as a decentralized utopia. A place where anyone could create, share, and own their contribution to the collective consciousness.
              </p>
            </FadeIn>

            <FadeIn>
              <p>
                <span className="font-medium">We lost our way.</span>
              </p>
              <p className="mt-8">
                Today, we toil for algorithms. We rent our audiences from platforms that change the rules on a whim. We build castles on rented land, only to watch them crumble when the terms of service update.
              </p>
            </FadeIn>

            <FadeIn>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-8">It's time to reclaim what is ours.</h2>
              <p>
                Mosswood exists to restore the balance of power. We believe that if you create it, you should own it. Not just the file, but the relationship with the person consuming it. The data. The revenue. The future value.
              </p>
            </FadeIn>

            <FadeIn>
              <ul className="space-y-12 border-l-2 border-neutral-200 pl-8 sm:pl-12 my-12">
                <li className="block">
                  <span className="block text-sm font-mono uppercase tracking-widest text-neutral-500 mb-2">Principle 01</span>
                  <span className="block text-3xl font-medium">Sovereignty is non-negotiable.</span>
                </li>
                <li className="block">
                  <span className="block text-sm font-mono uppercase tracking-widest text-neutral-500 mb-2">Principle 02</span>
                  <span className="block text-3xl font-medium">Direct connection, no interference.</span>
                </li>
                <li className="block">
                  <span className="block text-sm font-mono uppercase tracking-widest text-neutral-500 mb-2">Principle 03</span>
                  <span className="block text-3xl font-medium">Value flows to the creator first.</span>
                </li>
              </ul>
            </FadeIn>

            <FadeIn>
              <p>
                We are building the tools for the next generation of digital creators. Those who refuse to be serfs in a digital feudalism. Those who demand to be owners.
              </p>
            </FadeIn>

            <FadeIn>
              <div className="pt-12 border-t border-neutral-200">
                <p className="text-4xl sm:text-5xl font-bold tracking-tight mb-8">
                  Join us.
                </p>
                <form className="flex flex-col sm:flex-row gap-4 max-w-md">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 bg-transparent border-b-2 border-neutral-900 py-3 text-lg focus:outline-none placeholder-neutral-400"
                  />
                  <button
                    type="submit"
                    className="px-8 py-3 bg-neutral-900 text-white font-medium hover:bg-neutral-800 transition-colors"
                  >
                    Sign Manifest
                  </button>
                </form>
              </div>
            </FadeIn>
          </div>

        </div>
      </main>
    </div>
  )
}

