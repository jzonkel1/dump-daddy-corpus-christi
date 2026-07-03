import { business, nav, serviceAreas } from '../data'
import { Phone, Facebook, Instagram, Tiktok, ArrowRight } from './ui/Icons'
import logo from '/images/logo.png'

export default function Footer() {
  const year = 2026
  return (
    <footer className="bg-ink text-white">
      {/* CTA strip */}
      <div className="border-b border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-5 py-12 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Ready to clear it out?</h2>
            <p className="mt-1 text-white/60">Same-day dumpster rentals across the Coastal Bend.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary text-[16px]">Get Instant Quote <ArrowRight size={18} /></a>
            <a href={business.phoneHref} className="btn inline-flex border border-white/20 px-6 py-3.5 text-[16px] text-white hover:bg-white/10">
              <Phone size={18} className="text-blue" /> {business.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* main footer */}
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <img src={logo} alt="Dump Daddy" width="160" height="58" className="h-11 w-auto brightness-0 invert" />
          <p className="mt-4 max-w-xs text-[14.5px] leading-relaxed text-white/55">
            Locally owned dumpster rental, junk removal, and material hauling serving Corpus Christi and {business.region}.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              [Facebook, business.social.facebook, 'Facebook'],
              [Instagram, business.social.instagram, 'Instagram'],
              [Tiktok, business.social.tiktok, 'TikTok'],
            ].map(([Icon, href, name]) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/8 text-white/80 transition-colors hover:bg-blue hover:text-white">
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[13px] font-bold uppercase tracking-wide text-white/60">Services</h3>
          <ul className="mt-4 space-y-2.5">
            {nav.services.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="text-[14.5px] text-white/70 hover:text-blue">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[13px] font-bold uppercase tracking-wide text-white/60">Service Areas</h3>
          <ul className="mt-4 grid grid-cols-1 gap-2.5">
            {serviceAreas.slice(0, 8).map((a) => (
              <li key={a}><a href="#areas" className="text-[14.5px] text-white/70 hover:text-blue">{a}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[13px] font-bold uppercase tracking-wide text-white/60">Get In Touch</h3>
          <ul className="mt-4 space-y-3 text-[14.5px] text-white/70">
            <li><a href={business.phoneHref} className="font-bold text-white hover:text-blue">{business.phoneDisplay}</a></li>
            <li><a href={`mailto:${business.email}`} className="hover:text-blue">{business.email}</a></li>
            <li>{business.city}</li>
            <li className="pt-2">
              {business.hours.map(([d, h]) => (
                <div key={d} className="flex justify-between gap-4 text-[13.5px] text-white/55">
                  <span>{d}</span><span>{h}</span>
                </div>
              ))}
            </li>
          </ul>
        </div>
      </div>

      {/* legal bar */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-[13px] text-white/60 sm:flex-row">
          <p>© {year} {business.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#" className="hover:text-blue">Privacy Policy</a>
            <a href="#" className="hover:text-blue">Terms of Service</a>
            <a href="#" className="hover:text-blue">Accessibility</a>
            <a href="#" className="hover:text-blue">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
