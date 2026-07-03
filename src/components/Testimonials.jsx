import Reveal, { Kicker } from './ui/Reveal'
import { testimonials } from '../data'
import { Star, Quote } from './ui/Icons'

const avatarColors = ['bg-blue', 'bg-navy', 'bg-graphite']

function initials(name) {
  return name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
}

export default function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-mist py-20 sm:py-24">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Kicker className="justify-center">What Customers Say</Kicker>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight">
            Trusted by neighbors &amp; contractors.
          </h2>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 shadow-card">
            <span className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={17} className="text-blue" />
              ))}
            </span>
            <span className="text-[14px] font-bold text-ink">5.0 rating</span>
            <span className="text-[13px] text-charcoal/50">· Google reviews</span>
          </div>
          <p className="mt-3 text-[13px] font-medium uppercase tracking-wide text-charcoal/40">
            Sample reviews — replace with real Google testimonials
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-xl2 border border-line bg-white p-7 shadow-card">
                <Quote size={30} className="text-blue/25" />
                <div className="mt-3 flex">
                  {Array.from({ length: t.stars }).map((_, s) => (
                    <Star key={s} size={17} className="text-blue" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-charcoal/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-full ${avatarColors[i % 3]} text-[14px] font-bold text-white`}>
                    {initials(t.name)}
                  </span>
                  <div>
                    <div className="text-[15px] font-bold text-ink">{t.name}</div>
                    <div className="text-[13px] text-charcoal/55">{t.job} · {t.city}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
