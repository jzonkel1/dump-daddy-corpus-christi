import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal, { Kicker } from './ui/Reveal'
import { business } from '../data'
import { Check, ArrowRight, Phone, Upload, Bolt, Star } from './ui/Icons'

const services = ['Dumpster Rental', 'Junk Removal', 'Material Hauling', 'Waste Management']
const sizes = ['13 Yard — $300', '17 Yard — $350', '21 Yard — $450', 'Not sure — help me pick']

const field =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-charcoal/40 outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/25'
const label = 'mb-1.5 block text-[13px] font-bold uppercase tracking-wide text-charcoal/60'

function Labeled({ children, htmlFor, text }) {
  return (
    <div>
      <label htmlFor={htmlFor} className={label}>{text}</label>
      {children}
    </div>
  )
}

const steps = ['Your project', 'Location & details', 'Your info']

export default function QuoteForm() {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [data, setData] = useState({
    service: '', size: '', sameDay: '', date: '',
    address: '', city: '', message: '', file: '',
    name: '', phone: '', email: '',
  })
  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }))

  const next = () => setStep((s) => Math.min(s + 1, 2))
  const back = () => setStep((s) => Math.max(s - 1, 0))
  const submit = (e) => {
    e.preventDefault()
    // TODO(dev): wire to GoHighLevel webhook / FormSubmit / email before launch.
    setDone(true)
  }

  const pct = ((step + 1) / 3) * 100

  return (
    <section id="contact" className="scroll-mt-20 bg-ink py-20 text-white sm:py-24">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Left: value prop */}
          <Reveal>
            <Kicker>Free Instant Quote</Kicker>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight text-white">
              Get your price in under a minute.
            </h2>
            <p className="mt-4 max-w-md text-lg text-white/65">
              Tell us about your project and we’ll text or email a no-obligation quote — usually within the hour.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                'No-obligation, no pressure',
                'Same-day delivery available',
                'Upfront pricing — no hidden fees',
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[15.5px] font-medium text-white/85">
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-blue/20 text-blue">
                    <Check size={16} stroke={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex items-center gap-4 rounded-xl2 border border-white/10 bg-graphite p-5">
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-blue text-white">
                <Phone size={22} />
              </span>
              <div>
                <div className="text-[13px] font-semibold uppercase tracking-wide text-white/50">Prefer to talk?</div>
                <a href={business.phoneHref} className="font-display text-2xl font-extrabold text-white hover:text-blue">
                  {business.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right: form card */}
          <Reveal delay={0.1}>
            <div className="rounded-[1.5rem] bg-white p-6 text-ink shadow-cardhover sm:p-8">
              {done ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blue/12 text-blue">
                    <Check size={34} stroke={3} />
                  </span>
                  <h3 className="mt-5 text-2xl font-extrabold">Request received!</h3>
                  <p className="mt-2 max-w-sm text-[15px] text-charcoal/70">
                    Thanks{data.name ? `, ${data.name.split(' ')[0]}` : ''}! We’ll be in touch with your quote shortly.
                    Need it now? Call <a href={business.phoneHref} className="font-bold text-blue">{business.phoneDisplay}</a>.
                  </p>
                </div>
              ) : (
                <>
                  {/* progress */}
                  <div className="mb-6">
                    <div className="mb-2 flex items-center justify-between text-[13px] font-bold">
                      <span className="text-blue">Step {step + 1} of 3</span>
                      <span className="text-charcoal/50">{steps[step]}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-mist">
                      <motion.div
                        className="h-full rounded-full bg-blue"
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </div>

                  <form onSubmit={submit}>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        {step === 0 && (
                          <>
                            <Labeled htmlFor="service" text="Service needed">
                              <select id="service" required value={data.service} onChange={set('service')} className={field}>
                                <option value="" disabled>Select a service…</option>
                                {services.map((s) => <option key={s}>{s}</option>)}
                              </select>
                            </Labeled>
                            <Labeled htmlFor="size" text="Dumpster size">
                              <select id="size" value={data.size} onChange={set('size')} className={field}>
                                <option value="" disabled>Select a size…</option>
                                {sizes.map((s) => <option key={s}>{s}</option>)}
                              </select>
                            </Labeled>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <span className={label}>Need same-day?</span>
                                <div className="flex gap-2">
                                  {['Yes', 'No'].map((v) => (
                                    <button
                                      type="button"
                                      key={v}
                                      onClick={() => setData((d) => ({ ...d, sameDay: v }))}
                                      className={`flex-1 rounded-xl border px-3 py-3 text-[15px] font-bold transition-colors ${
                                        data.sameDay === v
                                          ? 'border-blue bg-blue/10 text-blue'
                                          : 'border-line text-charcoal/70 hover:border-blue/40'
                                      }`}
                                    >
                                      {v}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              <Labeled htmlFor="date" text="Preferred date">
                                <input id="date" type="date" value={data.date} onChange={set('date')} className={field} />
                              </Labeled>
                            </div>
                          </>
                        )}

                        {step === 1 && (
                          <>
                            <Labeled htmlFor="address" text="Project address">
                              <input id="address" type="text" placeholder="123 Ocean Dr" value={data.address} onChange={set('address')} className={field} />
                            </Labeled>
                            <Labeled htmlFor="city" text="City">
                              <input id="city" type="text" placeholder="Corpus Christi" value={data.city} onChange={set('city')} className={field} />
                            </Labeled>
                            <Labeled htmlFor="message" text="Tell us about your project">
                              <textarea id="message" rows={3} placeholder="What are you clearing out? Any access notes?" value={data.message} onChange={set('message')} className={field} />
                            </Labeled>
                            <div>
                              <span className={label}>Add photos (optional)</span>
                              <label htmlFor="file" className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-line px-4 py-4 text-[14px] text-charcoal/60 transition-colors hover:border-blue/50 hover:bg-mist">
                                <Upload size={20} className="text-blue" />
                                {data.file || 'Upload a photo of your project'}
                                <input id="file" type="file" accept="image/*" className="hidden" onChange={(e) => setData((d) => ({ ...d, file: e.target.files?.[0]?.name || 'Photo added' }))} />
                              </label>
                            </div>
                          </>
                        )}

                        {step === 2 && (
                          <>
                            <Labeled htmlFor="name" text="Full name">
                              <input id="name" type="text" required placeholder="Jane Doe" value={data.name} onChange={set('name')} className={field} />
                            </Labeled>
                            <Labeled htmlFor="phone" text="Phone number">
                              <input id="phone" type="tel" required placeholder="(361) 555-0123" value={data.phone} onChange={set('phone')} className={field} />
                            </Labeled>
                            <Labeled htmlFor="email" text="Email">
                              <input id="email" type="email" required placeholder="you@email.com" value={data.email} onChange={set('email')} className={field} />
                            </Labeled>
                            <p className="flex items-center gap-2 text-[13px] text-charcoal/55">
                              <Bolt size={15} className="flex-none text-blue" />
                              We’ll only use this to send your quote. No spam, ever.
                            </p>
                          </>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {/* nav buttons */}
                    <div className="mt-7 flex items-center gap-3">
                      {step > 0 && (
                        <button type="button" onClick={back} className="btn-ghost px-5 py-3 text-[15px]">Back</button>
                      )}
                      {step < 2 ? (
                        <button type="button" onClick={next} className="btn-primary flex-1 text-[16px]">
                          Continue <ArrowRight size={18} />
                        </button>
                      ) : (
                        <button type="submit" className="btn-primary flex-1 text-[16px]">
                          Get My Quote <ArrowRight size={18} />
                        </button>
                      )}
                    </div>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
