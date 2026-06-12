import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignClass = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`flex max-w-2xl flex-col gap-4 ${alignClass} ${className}`}
    >
      {eyebrow && (
        <span className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-silver-400/60" />
          {eyebrow}
          {align === 'center' && <span className="h-px w-8 bg-silver-400/60" />}
        </span>
      )}
      <h2 className="heading-display text-balance text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.12]">{title}</h2>
      {description && <p className="text-balance text-base sm:text-lg text-silver-400">{description}</p>}
    </motion.div>
  )
}
