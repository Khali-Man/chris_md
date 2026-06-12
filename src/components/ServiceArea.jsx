import { motion } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import SectionHeading from './SectionHeading'

export default function ServiceArea() {
  return (
    <section id="service-area" className="section-pad bg-ink-900 relative">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Service Area"
          title={`Mobile detailing across ${siteConfig.serviceArea.headline}`}
          description={siteConfig.serviceArea.description}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 overflow-hidden rounded-2xl border border-white/[0.06]"
          >
            <iframe
              title="Chris's Mobile Car Detailing Services location"
              src={siteConfig.mapEmbedSrc}
              className="h-[360px] w-full sm:h-[440px] grayscale-[35%] contrast-[1.05]"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col gap-4"
          >
            <div className="card-surface p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-silver-200">
                  <MapPin size={18} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-silver-100">Based in East Devonport</h3>
                  <p className="mt-1 text-sm text-silver-400">{siteConfig.address.full}</p>
                </div>
              </div>

              <a
                href={siteConfig.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-silver-200 hover:text-white transition-colors"
              >
                <Navigation size={15} />
                Get directions
              </a>
            </div>

            <div className="card-surface p-6 sm:p-7">
              <h3 className="font-display text-base font-semibold text-silver-100 mb-3">Towns we cover</h3>
              <div className="flex flex-wrap gap-2">
                {siteConfig.serviceArea.towns.map((town) => (
                  <span
                    key={town}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-silver-300"
                  >
                    {town}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs text-silver-500">
                Don&rsquo;t see your area listed? Get in touch &mdash; Chris is happy to travel further for larger jobs.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
