import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

function DotGridIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <circle
            key={`${row}-${col}`}
            cx={5 + col * 7}
            cy={5 + row * 7}
            r="1.5"
            fill="currentColor"
            className="text-moon-muted"
          />
        ))
      )}
    </svg>
  )
}

function CubeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2L21 7V17L12 22L3 17V7L12 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-moon-muted"
      />
      <path
        d="M12 12L21 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-moon-muted"
      />
      <path
        d="M12 12V22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-moon-muted"
      />
      <path
        d="M12 12L3 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-moon-muted"
      />
    </svg>
  )
}

function TargetIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-moon-muted"
      />
      <circle
        cx="12"
        cy="12"
        r="6"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-moon-muted"
      />
      <circle
        cx="12"
        cy="12"
        r="2"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-moon-muted"
      />
      <circle cx="12" cy="12" r="1" fill="currentColor" className="text-moon-muted" />
    </svg>
  )
}

function LayersIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2L22 8.5L12 15L2 8.5L12 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-moon-muted"
      />
      <path
        d="M2 15.5L12 22L22 15.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-moon-muted"
      />
      <path
        d="M2 12L12 18.5L22 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-moon-muted"
      />
    </svg>
  )
}

const features = [
  {
    icon: <CubeIcon />,
    title: 'Intelligent Architecture',
    description: 'Modular, scalable, and built for what’s next.',
  },
  {
    icon: <TargetIcon />,
    title: 'Adaptive Systems',
    description: 'Continuously learning. Always improving.',
  },
  {
    icon: <LayersIcon />,
    title: 'Secure by Design',
    description: 'Robust at the core. Trusted everywhere.',
  },
  {
    icon: <DotGridIcon />,
    title: 'Infinite Scalability',
    description: 'From zero to infinity, without limits.',
  },
]

export function FeaturesBar() {
  return (
    <section className="relative z-10 px-6 lg:px-10 pb-20">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-white/[0.06] bg-[#0c0c0e] overflow-hidden"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/[0.06]">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group p-8 lg:p-10 flex flex-col gap-5 hover:bg-white/[0.02] transition-colors duration-300"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-lg border border-white/10 text-moon-muted group-hover:text-moon-warm group-hover:border-white/20 transition-all duration-300">
                  {feature.icon}
                </div>

                <div>
                  <h3 className="text-sm font-medium text-moon-warm mb-2">{feature.title}</h3>
                  <p className="text-sm text-moon-muted leading-relaxed">{feature.description}</p>
                </div>

                <div className="mt-auto pt-2">
                  <ArrowRight
                    size={16}
                    strokeWidth={1.5}
                    className="text-moon-muted group-hover:text-moon-warm group-hover:translate-x-1 transition-all duration-300"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
