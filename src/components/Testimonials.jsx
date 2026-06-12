import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { reviews } from '../data/reviews'
import { siteConfig } from '../data/siteConfig'
import SectionHeading from './SectionHeading'

function Stars({ count }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={15}
          className={i < count ? 'fill-silver-200 text-silver-200' : 'text-silver-600'}
          strokeWidth={1.5}
        />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  const next = useCallback(() => setIndex((i) => (i + 1) % reviews.length), [])
  const prev = useCallback(() => setIndex((i) => (i - 1 + reviews.length) % reviews.length), [])

  useEffect(() => {
    const timer = setInterval(next, 7000)
    return () => clearInterval(timer)
  }, [next])

  const review = reviews[index]

  return (
    <section id="reviews" className="section-pad bg-ink-900 relative overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-steel-500/10 blur-3xl" />

      <div className="container-px relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Real Customer Reviews"
            title="Trusted across North-West Tasmania"
            description="Honest feedback from real Google reviews — the same standard of work, every time."
          />
          <div className="flex shrink-0 items-center gap-4 sm:pb-1">
            <div className="text-right">
              <div className="flex items-center justify-end gap-2">
                <span className="font-display text-3xl font-semibold text-silver-100">
                  {siteConfig.rating.value.toFixed(1)}
                </span>
                <Stars count={5} />
              </div>
              <p className="mt-1 text-xs text-silver-400">Based on Google reviews</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Featured slider */}
          <div className="lg:col-span-7">
            <div className="card-surface relative overflow-hidden p-8 sm:p-10 min-h-[280px] sm:min-h-[260px] flex flex-col">
              <Quote className="text-silver-600/40" size={36} strokeWidth={1.5} />

              <AnimatePresence mode="wait">
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-5 flex flex-1 flex-col"
                >
                  <p className="text-balance text-lg sm:text-xl leading-relaxed text-silver-100">
                    &ldquo;{review.text}&rdquo;
                  </p>

                  <div className="mt-6 flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-chrome-gradient font-display text-base font-semibold text-ink-950">
                      {review.initial}
                    </div>
                    <div>
                      <p className="font-semibold text-silver-100">{review.name}</p>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-silver-400">
                        <Stars count={review.rating} />
                        <span>&middot;</span>
                        <span>{review.timeAgo}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Controls */}
              <div className="mt-8 flex items-center justify-between">
                <div className="flex gap-2">
                  {reviews.map((r, i) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Show review from ${r.name}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === index ? 'w-7 bg-silver-200' : 'w-3 bg-silver-600/50 hover:bg-silver-500'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous review"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-silver-300 transition-colors hover:border-silver-300/40 hover:text-white"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next review"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-silver-300 transition-colors hover:border-silver-300/40 hover:text-white"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Photo proof */}
          <div className="lg:col-span-5">
            <div className="grid h-full grid-cols-2 gap-4">
              <div className="card-surface flex flex-col gap-2 p-6 justify-center">
                <p className="font-display text-3xl font-semibold text-silver-100">
                  {siteConfig.rating.value.toFixed(1)}<span className="text-silver-500 text-xl">/5</span>
                </p>
                <p className="text-xs text-silver-400">Average Google rating</p>
              </div>
              <div className="card-surface flex flex-col gap-2 p-6 justify-center">
                <p className="font-display text-3xl font-semibold text-silver-100">100%</p>
                <p className="text-xs text-silver-400">Five-star reviews</p>
              </div>
              <div className="col-span-2 overflow-hidden rounded-2xl border border-white/[0.06]">
                <img
                  src="/images/triton-exterior.jpg"
                  alt="Detailed Mitsubishi Triton ute, work completed by Chris's Mobile Car Detailing"
                  className="h-full max-h-56 w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
