import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { services } from '../data/services'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in your name, email and a short message.')
      return
    }
    setError('')

    /**
     * TODO: Wire this up to a real submission endpoint —
     * e.g. Formspree, Netlify Forms, or a custom API route.
     * For now this simply confirms receipt in the UI.
     */
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section-pad bg-ink-950 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-steel-500/10 blur-3xl" />

      <div className="container-px relative mx-auto max-w-7xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow mx-auto mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-silver-400/60" />
            Get In Touch
            <span className="h-px w-8 bg-silver-400/60" />
          </span>
          <h2 className="heading-display text-balance text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.12]">
            Ready to make your vehicle look its best?
          </h2>
          <p className="mt-4 text-balance text-base sm:text-lg text-silver-400">
            Send a few details about your vehicle and Chris will get back to you with a quote and
            available times &mdash; usually within one business day.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Contact details */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            custom={1}
            className="lg:col-span-4 flex flex-col gap-4"
          >
            <a
              href={siteConfig.phone.href}
              className="card-surface group flex items-center gap-4 p-6 transition-colors hover:border-silver-300/20"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-silver-200 transition-colors group-hover:text-white">
                <Phone size={20} strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs text-silver-400">Call or text</p>
                <p className="font-display text-base font-semibold text-silver-100">{siteConfig.phone.display}</p>
              </div>
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="card-surface group flex items-center gap-4 p-6 transition-colors hover:border-silver-300/20"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-silver-200 transition-colors group-hover:text-white">
                <Mail size={20} strokeWidth={1.75} />
              </div>
              <div className="overflow-hidden">
                <p className="text-xs text-silver-400">Email</p>
                <p className="font-display text-base font-semibold text-silver-100 truncate">{siteConfig.email}</p>
              </div>
            </a>

            <div className="card-surface flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-silver-200">
                <MapPin size={20} strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs text-silver-400">Based in</p>
                <p className="font-display text-base font-semibold text-silver-100">
                  East Devonport, TAS &mdash; mobile across NW Tasmania
                </p>
              </div>
            </div>

            <div className="card-surface p-6">
              <div className="flex items-center gap-2 text-silver-200 mb-3">
                <Clock size={16} strokeWidth={1.75} />
                <p className="font-display text-sm font-semibold">Availability</p>
              </div>
              <ul className="flex flex-col gap-1.5 text-sm">
                {siteConfig.hours.map((h) => (
                  <li key={h.day} className="flex justify-between text-silver-400">
                    <span>{h.day}</span>
                    <span className="text-silver-300">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            custom={2}
            className="lg:col-span-8"
          >
            <div className="card-surface p-6 sm:p-8">
              {submitted ? (
                <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-chrome-gradient text-ink-950">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-silver-100">Request received</h3>
                  <p className="mt-2 max-w-sm text-sm text-silver-400">
                    Thanks, {form.name.split(' ')[0]}! Chris will be in touch shortly to confirm your quote and
                    booking details.
                  </p>
                  <a href={siteConfig.phone.href} className="btn-secondary mt-6">
                    <Phone size={16} />
                    Or call now &mdash; {siteConfig.phone.display}
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field label="Full name" name="name" value={form.name} onChange={handleChange} required />
                    <Field
                      label="Email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={handleChange} />
                    <div className="flex flex-col gap-2">
                      <label htmlFor="service" className="text-sm font-medium text-silver-300">
                        Service of interest
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-silver-100 outline-none transition-colors focus:border-silver-300/40"
                      >
                        <option value="">Select a service&hellip;</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                        <option value="Not sure">Not sure / need advice</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-medium text-silver-300">
                      Tell us about your vehicle
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Make, model, condition, and your preferred date/time…"
                      className="resize-none rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-silver-100 placeholder:text-silver-500 outline-none transition-colors focus:border-silver-300/40"
                      required
                    />
                  </div>

                  {error && <p className="text-sm text-red-400">{error}</p>}

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-silver-500">
                      By submitting, you agree to be contacted about your enquiry.
                    </p>
                    <button type="submit" className="btn-primary group w-full sm:w-auto">
                      Book Appointment
                      <Send size={15} className="transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', value, onChange, required }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium text-silver-300">
        {label}
        {required && <span className="text-silver-500"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-silver-100 placeholder:text-silver-500 outline-none transition-colors focus:border-silver-300/40"
      />
    </div>
  )
}
