import { motion } from 'framer-motion'
import { processSteps } from '../data/process'
import SectionHeading from './SectionHeading'

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Process() {
  return (
    <section id="process" className="section-pad bg-ink-950 relative">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How It Works"
          title="From quote to transformation, simply"
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 relative">
          {/* Connector line (desktop) */}
          <div className="absolute top-[34px] left-0 right-0 hidden h-px bg-gradient-to-r from-transparent via-white/10 to-transparent lg:block" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.id}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  custom={i}
                  className="relative flex flex-col items-start gap-4"
                >
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.08] bg-ink-900 text-silver-100 shadow-chrome">
                    <Icon size={26} strokeWidth={1.75} />
                    <span className="absolute -top-2.5 -right-2.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-chrome-gradient px-1.5 font-mono text-[10px] font-semibold text-ink-950">
                      {step.id}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-silver-100">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-silver-400">{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
