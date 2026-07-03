import Reveal, { Kicker } from './ui/Reveal'
import { serviceAreas, business } from '../data'
import { Pin, Phone, Check } from './ui/Icons'

export default function ServiceAreas() {
  return (
    <section id="areas" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: copy + city list */}
          <Reveal>
            <Kicker>Service Area</Kicker>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight">
              Proudly serving the Coastal Bend.
            </h2>
            <p className="mt-4 max-w-lg text-lg text-charcoal/70">
              Fast, same-day drop-offs across Corpus Christi and every town around the bay. If you’re in the area, we’ll get a dumpster to you.
            </p>

            <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {serviceAreas.map((c) => (
                <li key={c}>
                  <span className="group flex items-center gap-2 rounded-lg border border-line px-3 py-2.5 text-[14.5px] font-semibold text-charcoal/80 transition-colors hover:border-blue/40 hover:bg-mist hover:text-blue">
                    <Check size={15} stroke={3} className="flex-none text-blue" />
                    {c}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-start gap-4 rounded-xl2 border border-line bg-mist p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[15px] font-bold text-ink">Don’t see your city?</p>
                <p className="text-[14px] text-charcoal/60">We cover the whole bend — just ask.</p>
              </div>
              <a href={business.phoneHref} className="btn-dark flex-none text-[15px]">
                <Phone size={17} className="text-blue" /> Call Us
              </a>
            </div>
          </Reveal>

          {/* Right: stylized coverage panel */}
          <Reveal delay={0.1}>
            <div className="relative aspect-square overflow-hidden rounded-[1.75rem] border border-line bg-ink shadow-cardhover">
              {/* dot grid */}
              <div
                className="absolute inset-0 opacity-[0.35]"
                style={{
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
                aria-hidden="true"
              />
              {/* coverage rings */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
                {[320, 230, 140].map((s, i) => (
                  <span
                    key={s}
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue/30"
                    style={{ width: s, height: s, opacity: 0.25 + i * 0.15 }}
                  />
                ))}
              </div>
              {/* radial glow */}
              <div
                className="absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(46,141,255,0.28), transparent 65%)' }}
                aria-hidden="true"
              />

              {/* center HQ pin */}
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue text-white shadow-blue">
                  <Pin size={26} />
                </span>
                <span className="mt-2 rounded-full bg-white px-3 py-1 text-[12px] font-bold text-ink shadow-card">
                  Corpus Christi HQ
                </span>
              </div>

              {/* floating city labels */}
              {[
                ['Portland', 'left-[16%] top-[20%]'],
                ['Ingleside', 'right-[12%] top-[26%]'],
                ['Rockport', 'right-[10%] top-[52%]'],
                ['Robstown', 'left-[10%] top-[46%]'],
                ['Calallen', 'left-[20%] bottom-[20%]'],
                ['Padre Island', 'right-[14%] bottom-[16%]'],
              ].map(([label, pos]) => (
                <span
                  key={label}
                  className={`absolute ${pos} flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[12px] font-semibold text-white/90 ring-1 ring-white/15 backdrop-blur`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue" /> {label}
                </span>
              ))}

              <div className="absolute bottom-5 left-5 rounded-xl bg-white/95 px-4 py-2.5 shadow-card">
                <div className="font-display text-2xl font-extrabold text-ink">9+ cities</div>
                <div className="text-[12px] font-semibold text-charcoal/55">across the Coastal Bend</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
