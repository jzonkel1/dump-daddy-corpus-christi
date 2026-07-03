import Reveal, { Kicker } from './ui/Reveal'
import { services } from '../data'
import { Dumpster, Sofa, Truck, Recycle, ArrowRight } from './ui/Icons'

const icons = { dumpster: Dumpster, sofa: Sofa, truck: Truck, recycle: Recycle }

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-mist py-20 sm:py-24">
      <div className="container-x">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Kicker>What We Do</Kicker>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight">
              Four services, one phone call.
            </h2>
          </div>
          <p className="max-w-sm text-[15.5px] leading-relaxed text-charcoal/70">
            From a single dumpster drop to full-service junk removal and ongoing commercial waste — we handle it all.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = icons[s.icon] || Dumpster
            return (
              <Reveal key={s.title} delay={(i % 4) * 0.07}>
                <a
                  href={s.href}
                  className="group flex h-full flex-col overflow-hidden rounded-xl2 border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-cardhover"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      width="800"
                      height="600"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-blue shadow-card backdrop-blur">
                      <Icon size={22} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-charcoal/65">{s.body}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold text-blue">
                      Learn more
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
