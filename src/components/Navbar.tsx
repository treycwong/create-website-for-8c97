import { useState, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Product', 'Features', 'Pricing', 'About', 'Contact']

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#09090b]/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 group">
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300 group-hover:-translate-y-0.5"
          >
            <path d="M14 2L26 24H2L14 2Z" fill="#fafaf9" />
          </svg>
          <span className="text-lg font-medium tracking-tight text-moon-warm">Moonlift</span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-moon-muted hover:text-moon-warm transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#signin"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-sm text-moon-warm hover:bg-white/5 hover:border-white/30 transition-all duration-200"
        >
          Sign in
          <ArrowRight size={14} strokeWidth={1.5} />
        </a>
      </div>
    </nav>
  )
}
