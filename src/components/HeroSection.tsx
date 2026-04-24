import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { AbstractVisual } from './AbstractVisual'

export function HeroSection() {
  const [activeDot, setActiveDot] = useState(0)
  const dots = [0, 1, 2, 3, 4]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveDot((prev) => (prev + 1) % dots.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [dots.length])

  return (
    <section className="relative min-h-[100dvh] pt-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100dvh_-_5rem)] py-16 lg:py-0">
          {/* Left content */}
          <div className="relative z-10 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-moon-warm" />
              <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-moon-muted">
                Core Engine
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tight text-balance"
            >
              <span className="text-moon-warm block">Clarity</span>
              <span className="text-moon-warm block">through</span>
              <span className="text-[#7c7c7c] block">complexity.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 text-base lg:text-lg text-moon-muted leading-relaxed max-w-[45ch]"
            >
              Discover the core engine that brings clarity to the complex and powers the next
              generation of technology.
            </motion.p>

            <motion.a
              href="#discover"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 inline-flex items-center gap-3 px-7 py-3.5 w-fit rounded-lg border border-white/15 text-sm font-medium text-moon-warm hover:bg-white/5 hover:border-white/25 transition-all duration-300 active:scale-[0.98]"
            >
              Discover the Core
              <ArrowRight size={16} strokeWidth={1.5} />
            </motion.a>
          </div>

          {/* Right visual */}
          <div className="relative h-[400px] lg:h-[600px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full"
            >
              <AbstractVisual />
            </motion.div>

            {/* Slide indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute top-8 right-0 text-xs text-moon-muted tracking-widest font-mono hidden lg:block"
            >
              — // 0{activeDot + 1}
            </motion.div>

            {/* Vertical dot navigation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4"
            >
              {dots.map((i) => (
                <button
                  key={i}
                  onClick={() => setActiveDot(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeDot
                      ? 'w-2 h-2 bg-moon-warm shadow-[0_0_8px_rgba(250,250,249,0.4)]'
                      : 'w-1.5 h-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Ambient background gradient */}
      <div
        className="absolute top-0 right-0 w-[60%] h-full pointer-events-none opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at 80% 50%, rgba(255,250,240,0.04) 0%, transparent 60%)',
        }}
      />
    </section>
  )
}
