import { motion } from 'framer-motion'
import { Phone, ArrowRight, Sparkles, ShieldCheck, Star, ThumbsUp } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'

const TRUST_BADGES = [
  { icon: Sparkles, label: 'Mobile Service' },
  { icon: ShieldCheck, label: 'Professional Equipment' },
  { icon: Star, label: 'Highly Rated' },
  { icon: ThumbsUp, label: 'Customer Satisfaction' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100vh] w-full items-center overflow-hidden bg-ink-950">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/bmw-hero.jpg"
          alt="Freshly detailed BMW 3 Series with a deep, mirror-like paint finish, parked beside a waterfront"
          className="h-full w-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-hero-scrim" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40" />
      </div>

      {/* Content */}
      <div className="container-px relative z-10 mx-auto w-full max-w-7xl pt-28 sm:pt-32 pb-20">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="eyebrow mb-5 flex items-center gap-3 text-silver-300"
        >
          <span className="h-px w-8 bg-silver-400/60" />
          North-West Tasmania &mdash; Mobile Detailing Studio
        </motion.p>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="heading-display text-balance max-w-2xl text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] leading-[1.08]"
        >
          Professional Mobile Car Detailing{' '}
          <span className="chrome-text">At Your Doorstep</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="mt-6 max-w-xl text-balance text-base sm:text-lg text-silver-300"
        >
          Convenient, professional vehicle detailing that restores, protects and
          enhances your vehicle &mdash; without you leaving home.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a href="#contact" className="btn-primary group">
            Book A Detail
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a href={siteConfig.phone.href} className="btn-secondary group">
            <Phone size={16} className="transition-transform group-hover:scale-110" />
            Call Now &mdash; {siteConfig.phone.display}
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="mt-14 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4"
        >
          {TRUST_BADGES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 backdrop-blur-sm"
            >
              <Icon size={16} className="text-silver-300" strokeWidth={2} />
              <span className="text-xs sm:text-sm font-medium text-silver-200 whitespace-nowrap">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 sm:block"
      >
        <div className="flex flex-col items-center gap-2 text-silver-400">
          <span className="font-mono text-[10px] uppercase tracking-widest2">Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-silver-400 to-transparent" />
        </div>
      </motion.div>
    </section>
  )
}
