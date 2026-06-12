import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import Logo from './Logo'
import { siteConfig } from '../data/siteConfig'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Why Chris', href: '#why-us' },
  { label: 'Our Work', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Process', href: '#process' },
  { label: 'Service Area', href: '#service-area' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close the mobile menu first, then scroll to the target section once
  // the close animation has finished — clicking an anchor while the menu
  // is collapsing can cause the browser to drop the scroll/jump entirely.
  const handleNavClick = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const wasOpen = open
    setOpen(false)

    const scrollToTarget = () => {
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }

    if (wasOpen) {
      // Match the mobile menu's exit transition duration
      setTimeout(scrollToTarget, 300)
    } else {
      scrollToTarget()
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-950/85 backdrop-blur-md border-b border-white/[0.06] shadow-[0_1px_0_0_rgba(255,255,255,0.02)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="container-px mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          className="flex items-center"
          aria-label="Chris's Mobile Car Detailing — home"
        >
          <Logo />
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-silver-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={siteConfig.phone.href}
            className="flex items-center gap-2 text-sm font-semibold text-silver-200 hover:text-white transition-colors"
          >
            <Phone size={16} strokeWidth={2} />
            {siteConfig.phone.display}
          </a>
          <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="btn-primary !px-5 !py-2.5 text-xs">
            Book A Detail
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex items-center justify-center rounded-full border border-white/10 p-2.5 text-silver-100"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-white/[0.06] bg-ink-950/95 backdrop-blur-md"
          >
            <ul className="container-px mx-auto flex max-w-7xl flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-silver-200 transition-colors hover:bg-white/[0.04] hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 flex flex-col gap-3 px-3 pt-2">
                <a
                  href={siteConfig.phone.href}
                  className="flex items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-silver-100"
                >
                  <Phone size={16} />
                  {siteConfig.phone.display}
                </a>
                <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="btn-primary w-full">
                  Book A Detail
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}