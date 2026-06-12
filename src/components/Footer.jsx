import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react'
import Logo from './Logo'
import { siteConfig } from '../data/siteConfig'

const QUICK_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Why Chris', href: '#why-us' },
  { label: 'Our Work', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Process', href: '#process' },
  { label: 'Service Area', href: '#service-area' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-950">
      <div className="container-px mx-auto max-w-7xl py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-silver-400">
              Premium mobile car detailing across North-West Tasmania &mdash; restoring, protecting and
              enhancing your vehicle, wherever you are.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.social.facebook}
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] text-silver-300 transition-colors hover:border-silver-300/40 hover:text-white"
              >
                <Facebook size={17} />
              </a>
              <a
                href={siteConfig.social.instagram}
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] text-silver-300 transition-colors hover:border-silver-300/40 hover:text-white"
              >
                <Instagram size={17} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest2 text-silver-400">Quick Links</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-silver-300 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest2 text-silver-400">Contact</h3>
            <ul className="mt-5 flex flex-col gap-4">
              <li>
                <a
                  href={siteConfig.phone.href}
                  className="flex items-start gap-3 text-sm text-silver-300 transition-colors hover:text-white"
                >
                  <Phone size={16} className="mt-0.5 shrink-0" />
                  {siteConfig.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 text-sm text-silver-300 transition-colors hover:text-white"
                >
                  <Mail size={16} className="mt-0.5 shrink-0" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-silver-300 transition-colors hover:text-white"
                >
                  <MapPin size={16} className="mt-0.5 shrink-0" />
                  {siteConfig.address.full}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest2 text-silver-400">Availability</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {siteConfig.hours.map((h) => (
                <li key={h.day} className="flex flex-col text-sm">
                  <span className="text-silver-300">{h.day}</span>
                  <span className="text-silver-500">{h.time}</span>
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn-primary mt-6 !px-5 !py-2.5 text-xs">
              Book A Detail
            </a>
          </div>
        </div>

        <div className="divider-line my-10" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-silver-500">
            &copy; {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest2 text-silver-600">
            Mobile Detailing &middot; North-West Tasmania
          </p>
        </div>
      </div>
    </footer>
  )
}
