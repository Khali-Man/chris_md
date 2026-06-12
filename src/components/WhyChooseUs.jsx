import { motion } from 'framer-motion'
import { Car, Eye, BadgeCheck, Users, Clock } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { siteConfig } from '../data/siteConfig'

const POINTS = [
  {
    icon: Car,
    title: 'Mobile Convenience',
    description:
      'Chris brings the studio to you — your home, office or worksite. No queues, no drop-offs, no lost time.',
  },
  {
    icon: Eye,
    title: 'Attention To Detail',
    description:
      'Every panel, vent and seam is treated with the same care, using a methodical process refined over hundreds of vehicles.',
  },
  {
    icon: BadgeCheck,
    title: 'Professional Service',
    description:
      'Premium products, professional-grade equipment, and a calm, courteous approach from start to finish.',
  },
  {
    icon: Users,
    title: 'Trusted Locally',
    description: `Rated ${siteConfig.rating.value.toFixed(1)} stars by customers across North-West Tasmania, with a growing list of repeat clients.`,
  },
  {
    icon: Clock,
    title: 'Reliable Scheduling',
    description: 'Punctual, communicative, and easy to book — Chris turns up when he says he will, every time.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-pad bg-ink-900 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-steel-500/10 blur-3xl" />

      <div className="container-px relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Why Choose Chris"
              title="The detail your vehicle deserves"
              description="A service built around trust, consistency, and genuine care for your vehicle — whether it's a daily driver or your pride and joy."
            />

            <div className="mt-10 hidden lg:block">
              <div className="card-surface p-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-4xl font-semibold text-silver-100">
                    {siteConfig.rating.value.toFixed(1)}
                  </span>
                  <span className="text-silver-400">/ 5</span>
                </div>
                <p className="mt-1 text-sm text-silver-400">
                  Average rating from {siteConfig.rating.count}+ verified Google reviews
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {POINTS.map((point, i) => {
                const Icon = point.icon
                return (
                  <motion.div
                    key={point.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                    custom={i}
                    className={`card-surface flex flex-col gap-4 p-6 sm:p-7 ${
                      i === POINTS.length - 1 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-silver-200">
                      <Icon size={20} strokeWidth={1.75} />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-silver-100">{point.title}</h3>
                    <p className="text-sm leading-relaxed text-silver-400">{point.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
