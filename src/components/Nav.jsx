import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { business, nav } from '../data'
import { ChevronDown, Phone, Menu, X, ArrowRight } from './ui/Icons'
import logo from '/images/logo.png'

function DesktopDropdown({ label, children, wide = false }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[14.5px] font-semibold text-charcoal/90 transition-colors hover:text-blue"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16 }}
            className={`absolute left-0 top-full pt-3 ${wide ? 'w-[320px]' : 'w-[260px]'}`}
          >
            <div className="card p-2 shadow-cardhover">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
  }, [mobile])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow ${
        scrolled ? 'shadow-nav' : 'border-b border-line'
      }`}
    >
      <nav className="container-x flex h-[68px] items-center justify-between gap-4" aria-label="Primary">
        <a href="#top" className="flex items-center" aria-label="Dump Daddy home">
          <img src={logo} alt="Dump Daddy — Rolloffs & Haul Offs" width="150" height="55" className="h-10 w-auto" />
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          <DesktopDropdown label="Services" wide>
            {nav.services.map((s) => (
              <a key={s.label} href={s.href} className="group flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-mist">
                <div>
                  <div className="text-[15px] font-bold text-ink group-hover:text-blue">{s.label}</div>
                  <div className="text-[13px] text-charcoal/55">{s.desc}</div>
                </div>
              </a>
            ))}
          </DesktopDropdown>

          <DesktopDropdown label="Service Areas">
            <div className="grid grid-cols-2 gap-0.5 p-1">
              {nav.areas.map((a) => (
                <a key={a} href="#areas" className="rounded-md px-2.5 py-1.5 text-[14px] font-medium text-charcoal/80 transition-colors hover:bg-mist hover:text-blue">
                  {a}
                </a>
              ))}
            </div>
            <a href="#areas" className="mt-1 flex items-center justify-between rounded-lg bg-ink px-3 py-2.5 text-[13px] font-semibold text-white">
              See full service map <ArrowRight size={15} />
            </a>
          </DesktopDropdown>

          <a href="#pricing" className="whitespace-nowrap rounded-full px-2.5 py-2 text-[14.5px] font-semibold text-charcoal/90 transition-colors hover:text-blue">Pricing</a>
          {nav.links.map((l) => (
            <a key={l.label} href={l.href} className="whitespace-nowrap rounded-full px-2.5 py-2 text-[14.5px] font-semibold text-charcoal/90 transition-colors hover:text-blue">
              {l.label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a href={business.phoneHref} className="hidden items-center gap-2 whitespace-nowrap text-[14.5px] font-bold text-ink transition-colors hover:text-blue xl:flex">
            <Phone size={18} className="text-blue" />
            {business.phoneDisplay}
          </a>
          <a href="#contact" className="btn-primary whitespace-nowrap px-5 py-3 text-[14.5px]">Get Instant Quote</a>
        </div>

        {/* Mobile toggle */}
        <button
          className="flex h-11 w-11 items-center justify-center rounded-lg text-ink lg:hidden"
          onClick={() => setMobile(true)}
          aria-label="Open menu"
        >
          <Menu size={26} />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/40 lg:hidden"
            onClick={() => setMobile(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex h-[68px] items-center justify-between border-b border-line px-5">
                <img src={logo} alt="Dump Daddy" width="130" height="48" className="h-9 w-auto" />
                <button className="flex h-11 w-11 items-center justify-center rounded-lg" onClick={() => setMobile(false)} aria-label="Close menu">
                  <X size={26} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-4">
                <p className="kicker mb-2">Services</p>
                {nav.services.map((s) => (
                  <a key={s.label} href={s.href} onClick={() => setMobile(false)} className="block rounded-lg py-2.5 text-[17px] font-bold text-ink">{s.label}</a>
                ))}
                <div className="my-4 h-px bg-line" />
                <a href="#pricing" onClick={() => setMobile(false)} className="block rounded-lg py-2.5 text-[17px] font-bold text-ink">Pricing</a>
                {nav.links.map((l) => (
                  <a key={l.label} href={l.href} onClick={() => setMobile(false)} className="block rounded-lg py-2.5 text-[17px] font-bold text-ink">{l.label}</a>
                ))}
                <a href="#areas" onClick={() => setMobile(false)} className="block rounded-lg py-2.5 text-[17px] font-bold text-ink">Service Areas</a>
                <div className="my-4 h-px bg-line" />
                <p className="kicker mb-2">Serving</p>
                <p className="text-[14px] leading-relaxed text-charcoal/70">{nav.areas.join(' · ')}</p>
              </div>
              <div className="space-y-3 border-t border-line p-5">
                <a href={business.phoneHref} className="btn-dark w-full text-[16px]"><Phone size={18} /> {business.phoneDisplay}</a>
                <a href="#contact" onClick={() => setMobile(false)} className="btn-primary w-full text-[16px]">Get Instant Quote</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
