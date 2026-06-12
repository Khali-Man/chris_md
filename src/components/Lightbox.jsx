import { useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ images, index, onClose, onNavigate }) {
  const item = images[index]

  const handleKey = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + images.length) % images.length)
    },
    [index, images.length, onClose, onNavigate]
  )

  useEffect(() => {
    if (!item) return
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [item, handleKey])

  if (!item) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/92 backdrop-blur-md p-4 sm:p-8"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`${item.title} — image preview`}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 sm:right-8 sm:top-8 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-silver-100 transition-colors hover:bg-white/[0.1]"
          aria-label="Close preview"
        >
          <X size={20} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate((index - 1 + images.length) % images.length)
          }}
          className="absolute left-2 sm:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-silver-100 transition-colors hover:bg-white/[0.1]"
          aria-label="Previous image"
        >
          <ChevronLeft size={22} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate((index + 1) % images.length)
          }}
          className="absolute right-2 sm:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-silver-100 transition-colors hover:bg-white/[0.1]"
          aria-label="Next image"
        >
          <ChevronRight size={22} />
        </button>

        <motion.figure
          key={item.id}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-full max-w-4xl flex-col items-center"
        >
          <img
            src={item.src}
            alt={`${item.title} — ${item.category}`}
            className="max-h-[75vh] w-auto rounded-xl border border-white/[0.08] object-contain shadow-chrome"
          />
          <figcaption className="mt-5 text-center">
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-silver-400">{item.category}</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-silver-100">{item.title}</h3>
            <p className="mt-1 text-sm text-silver-400">{item.description}</p>
          </figcaption>
        </motion.figure>
      </motion.div>
    </AnimatePresence>
  )
}
