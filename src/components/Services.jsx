import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/services'
import SectionHeading from './SectionHeading'

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Services() {
  return (
    <section id="services" className="section-pad bg-ink-950 relative">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What We Offer"
          title="Detailing services, tailored to your vehicle"
          description="From a quick refresh to full paint correction and long-term protection — every service is carried out with professional-grade products and equipment, at your home or workplace."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                custom={i}
                className="card-surface group relative flex flex-col gap-5 p-7 sm:p-8 transition-all duration-300 hover:border-silver-300/20 hover:shadow-chrome"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-silver-200 transition-colors duration-300 group-hover:border-silver-300/30 group-hover:text-white">
                    <Icon size={22} strokeWidth={1.75} />
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-silver-500 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-silver-200 group-hover:opacity-100"
                  />
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-silver-100">{service.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-silver-400">{service.description}</p>
                </div>

                <ul className="mt-auto flex flex-col gap-2 pt-4 border-t border-white/[0.06]">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-silver-300">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-silver-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
