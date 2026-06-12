import { useState } from 'react'
import { motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import { galleryImages } from '../data/gallery'
import SectionHeading from './SectionHeading'
import Lightbox from './Lightbox'
import BeforeAfterSlider from './BeforeAfterSlider'

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <section id="gallery" className="section-pad bg-ink-950 relative">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Work"
          title="See the difference, up close"
          description="A selection of recent details — every vehicle washed, corrected and protected to the same exacting standard, whether it's a daily driver or a weekend favourite."
        />

        {/* Interactive before/after */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
        >
          <div className="order-2 lg:order-1 lg:col-span-7">
            <BeforeAfterSlider beforeSrc="/images/mazda-cx5-detail.jpg" afterSrc="/images/mazda-cx5-detail.jpg" />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <p className="eyebrow mb-3">Drag To Compare</p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-silver-100">
              The difference a professional detail makes
            </h3>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-silver-400">
              Drag the slider to see how a full exterior detail lifts grime, restores
              clarity and brings back the depth in your paintwork &mdash; the same
              transformation every vehicle receives.
            </p>
          </div>
        </motion.div>

        {/* Grid gallery */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, i) => (
            <motion.button
              key={image.id}
              type="button"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              custom={i}
              onClick={() => setActiveIndex(i)}
              className={`group relative overflow-hidden rounded-2xl border border-white/[0.06] text-left ${
                i === 0 ? 'sm:col-span-2 lg:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={image.src}
                alt={`${image.title} — ${image.description}`}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

              <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-widest2 text-silver-300">{image.category}</p>
                <h3 className="mt-1 font-display text-lg sm:text-xl font-semibold text-silver-100">{image.title}</h3>
              </div>

              <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink-950/50 text-silver-200 opacity-0 transition-all duration-300 group-hover:opacity-100 backdrop-blur-sm">
                <Expand size={15} />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <Lightbox
        images={galleryImages}
        index={activeIndex ?? -1}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  )
}
