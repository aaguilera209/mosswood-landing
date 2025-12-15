'use client'

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Shield, TrendingUp, Users, ArrowRight, Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'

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

const MenuOverlay = ({ isOpen, onClose }) => {
  const menuVariants = {
    closed: {
      opacity: 0,
      y: "-100%",
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  }

  const linkVariants = {
    closed: { y: 20, opacity: 0 },
    open: (i) => ({
      y: 0,
      opacity: 1,
      transition: { delay: 0.3 + i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="closed"
          animate="open"
          exit="closed"
          variants={menuVariants}
          className="fixed inset-0 bg-neutral-900 text-white z-40 flex flex-col p-6"
        >
          <div className="flex justify-between items-baseline py-2">
            <span className="text-2xl font-bold tracking-tighter">mosswood</span>
            <button 
              onClick={onClose}
              className="text-sm font-medium hover:text-neutral-400 transition-colors uppercase tracking-widest"
            >
              Close
            </button>
          </div>
          
          <div className="flex-1 flex flex-col justify-center items-center gap-8">
            {['Manifesto', 'Features', 'Waitlist', 'Contact'].map((item, i) => (
              <motion.a
                key={item}
                custom={i}
                variants={linkVariants}
                href={item === 'Manifesto' ? '/manifesto' : '#'}
                className="text-6xl sm:text-8xl font-bold tracking-tighter hover:text-neutral-400 transition-colors"
                onClick={onClose}
              >
                {item}
              </motion.a>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex justify-between text-sm font-mono uppercase tracking-widest text-neutral-500"
          >
            <span>Based in SF</span>
            <span>© 2024</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  return (
    <div ref={containerRef} className="min-h-screen bg-neutral-50 text-neutral-900 selection:bg-neutral-900 selection:text-white overflow-hidden">
      
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 mix-blend-difference text-white">
        <div className="container mx-auto px-6 py-8 flex justify-between items-baseline">
          <a href="#" className="text-2xl font-bold tracking-tighter hover:opacity-70 transition-opacity">
            mosswood
          </a>
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="text-sm font-medium hover:underline decoration-1 underline-offset-4 hidden sm:block"
          >
            Menu
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center px-6">
        <div className="w-full max-w-[90vw] mx-auto">
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[12vw] sm:text-[14vw] leading-[0.8] font-bold tracking-tighter text-center whitespace-nowrap"
          >
            MOSSWOOD
          </motion.h1>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mt-8 sm:mt-4 max-w-6xl mx-auto w-full">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-lg sm:text-xl font-medium max-w-xs leading-tight"
            >
              The future of creative ownership. <br/>
              <span className="text-neutral-400">Built for the sovereign creator.</span>
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="mt-8 sm:mt-0"
            >
              <div className="flex items-center gap-2 text-sm font-mono uppercase tracking-widest border-b border-neutral-900 pb-1 cursor-pointer group">
                Scroll to explore
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Manifesto / Mission */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-4xl">
          <FadeIn>
            <p className="text-4xl sm:text-6xl font-medium leading-[1.1] tracking-tight">
              We believe in a web where <span className="text-neutral-400">creators are owners</span>. Where the algorithm doesn't dictate your worth, and your audience belongs to you alone.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Benefits - Large Poster Style */}
      <section className="py-24 space-y-32">
        
        {/* Feature 01 */}
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end border-t border-neutral-200 pt-8">
              <div className="lg:col-span-3">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">01 — Foundation</span>
              </div>
              <div className="lg:col-span-6">
                <h2 className="text-6xl sm:text-8xl font-bold tracking-tighter mb-6">OWNERSHIP</h2>
                <p className="text-xl text-neutral-600 max-w-md">
                  Your content is your asset. We provide the infrastructure for true digital sovereignty, free from platform lock-in.
                </p>
              </div>
              <div className="lg:col-span-3 flex justify-end">
                <Shield className="w-24 h-24 stroke-[1] text-neutral-900" />
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Feature 02 */}
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end border-t border-neutral-200 pt-8">
              <div className="lg:col-span-3">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">02 — Growth</span>
              </div>
              <div className="lg:col-span-6">
                <h2 className="text-6xl sm:text-8xl font-bold tracking-tighter mb-6">REVENUE</h2>
                <p className="text-xl text-neutral-600 max-w-md">
                  Direct-to-consumer monetization. Keep the value you create. No middlemen, no hidden fees, just pure value exchange.
                </p>
              </div>
              <div className="lg:col-span-3 flex justify-end">
                <TrendingUp className="w-24 h-24 stroke-[1] text-neutral-900" />
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Feature 03 */}
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end border-t border-neutral-200 pt-8">
              <div className="lg:col-span-3">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">03 — Community</span>
              </div>
              <div className="lg:col-span-6">
                <h2 className="text-6xl sm:text-8xl font-bold tracking-tighter mb-6">CONNECTION</h2>
                <p className="text-xl text-neutral-600 max-w-md">
                  Unfiltered access to your tribe. Build a database you own, fostering relationships that last beyond any single platform.
                </p>
              </div>
              <div className="lg:col-span-3 flex justify-end">
                <Users className="w-24 h-24 stroke-[1] text-neutral-900" />
              </div>
            </div>
          </FadeIn>
        </div>

      </section>

      {/* CTA Section */}
      <section className="min-h-screen bg-neutral-900 text-white flex items-center justify-center px-6 py-24 mt-24">
        <div className="w-full max-w-4xl">
          <FadeIn>
            <h2 className="text-5xl sm:text-7xl font-bold tracking-tighter mb-12 text-center">
              Claim your corner <br/> of the internet.
            </h2>
            
            <form className="max-w-xl mx-auto w-full relative">
              <input 
                type="email" 
                placeholder="email@address.com" 
                className="w-full bg-transparent border-b-2 border-neutral-700 py-6 text-2xl sm:text-3xl placeholder-neutral-700 focus:outline-none focus:border-white transition-colors text-center"
              />
              <button 
                type="submit"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-sm font-bold uppercase tracking-widest hover:text-neutral-400 transition-colors"
              >
                Join Waitlist
              </button>
            </form>

            <div className="mt-24 flex justify-between items-end text-neutral-500 text-sm font-mono uppercase tracking-widest">
              <div>
                Based in San Francisco
              </div>
              <div>
                © 2024 Mosswood
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

    </div>
  )
}
