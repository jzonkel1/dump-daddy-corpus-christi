import Reveal, { Kicker } from './ui/Reveal'
import { pricing } from '../data'
import { Check, ArrowRight, Dumpster } from './ui/Icons'

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 bg-mist py-20 sm:py-24">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Kicker className="justify-center">Transparent Pricing</Kicker>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight">
            Real prices. No calling around.
          </h2>
          <p className="mt-4 text-lg text-charcoal/70">
            Flat-rate roll-off dumpsters with your first ton and a 7-day rental included. Pick a size and book in under a minute.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pricing.cards.map((c, i) => (
            <Reveal key={c.size} delay={i * 0.08}>
              <div
                className={`relative flex h-full flex-col rounded-xl2 border p-7 transition-all duration-300 ${
                  c.featured
                    ? 'border-blue bg-ink text-white shadow-cardhover lg:-translate-y-3'
                    : 'border-line bg-white text-ink shadow-card hover:-translate-y-1 hover:shadow-cardhover'
                }`}
              >
                {c.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue px-4 py-1 text-[12px] font-bold uppercase tracking-wide text-white shadow-blue">
                    Most Popular
                  </span>
                )}

                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      c.featured ? 'bg-blue text-white' : 'bg-blue/12 text-blue'
                    }`}
                  >
                    <Dumpster size={24} />
                  </span>
                  <div>
                    <div className={`font-display text-xl font-extrabold ${c.featured ? 'text-white' : 'text-ink'}`}>
                      {c.size}
                    </div>
                    <div className={`text-[13px] ${c.featured ? 'text-white/60' : 'text-charcoal/50'}`}>{c.dims}</div>
                  </div>
                </div>

                <div className="mt-6 flex items-end gap-1.5">
                  <span className="font-display text-5xl font-extrabold tracking-tight">${c.price}</span>
                  <span className={`mb-1.5 text-[14px] font-medium ${c.featured ? 'text-white/60' : 'text-charcoal/50'}`}>
                    incl. 1st ton
                  </span>
                </div>
                <p className={`mt-1 text-[14px] font-semibold ${c.featured ? 'text-blue' : 'text-blue'}`}>
                  {c.best}
                </p>

                <ul className="mt-6 space-y-3">
                  {c.uses.map((u) => (
                    <li key={u} className="flex items-start gap-2.5 text-[15px]">
                      <Check size={18} stroke={3} className={c.featured ? 'mt-0.5 flex-none text-blue' : 'mt-0.5 flex-none text-blue'} />
                      <span className={c.featured ? 'text-white/85' : 'text-charcoal/80'}>{u}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-8 ${c.featured ? 'btn-primary' : 'btn-dark'} w-full`}
                >
                  Reserve {c.size} <ArrowRight size={17} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* footnotes */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 max-w-3xl rounded-xl2 border border-line bg-white p-6 text-center shadow-card">
            <p className="text-[15px] font-semibold text-ink">
              Additional weight billed at{' '}
              <span className="text-blue">{pricing.overage}</span> — that’s it.
            </p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-charcoal/60">{pricing.disclaimer}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
