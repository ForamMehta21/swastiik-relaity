import content from '../data/content.json'
import { Quote } from 'lucide-react'

export default function About() {
  const { about, home } = content
  return (
    <div>
      <section className="container-px max-w-7xl mx-auto py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="eyebrow">{about.eyebrow}</span>
          <h1 className="section-title">{about.title}</h1>
          <p className="mt-5 text-charcoal/75 leading-relaxed text-lg">{about.body}</p>
          <div className="mt-8 grid grid-cols-2 gap-5">
            {home.stats.slice(0, 4).map((s) => (
              <div key={s.label} className="border-l-2 border-gold pl-4">
                <div className="text-2xl font-serif text-forest">{s.value}</div>
                <div className="text-xs uppercase tracking-wider text-charcoal/60 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img src={about.founder.image} alt={about.founder.name} className="rounded-3xl w-full aspect-[4/5] object-cover shadow-soft" />
          <div className="absolute -bottom-6 -left-6 bg-forest text-cream p-6 rounded-2xl max-w-xs shadow-soft hidden md:block">
            <Quote size={20} className="text-gold mb-2" />
            <p className="text-sm leading-relaxed">"{about.founder.quote}"</p>
            <div className="mt-3 text-xs text-cream/70">— {about.founder.name}, {about.founder.role}</div>
          </div>
        </div>
      </section>

      <section className="bg-ivory/60">
        <div className="container-px max-w-7xl mx-auto py-20">
          <div className="text-center mb-12">
            <span className="eyebrow">Our Values</span>
            <h2 className="section-title">What we stand for.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {about.values.map((v, i) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 border border-ivory">
                <div className="w-10 h-10 rounded-full bg-gold/20 text-gold-dark grid place-items-center font-serif font-bold mb-4">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-forest mb-1.5">{v.title}</h3>
                <p className="text-sm text-charcoal/70 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-px max-w-5xl mx-auto py-20">
        <div className="text-center mb-12">
          <span className="eyebrow">Milestones</span>
          <h2 className="section-title">Our journey.</h2>
        </div>
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold/40 -translate-x-px"></div>
          <div className="space-y-10">
            {about.milestones.map((m, i) => (
              <div key={m.year} className={`relative md:grid md:grid-cols-2 md:gap-10 ${i % 2 ? 'md:[&>div:first-child]:order-2' : ''}`}>
                <div className={`pl-12 md:pl-0 ${i % 2 ? 'md:text-left md:pl-10' : 'md:text-right md:pr-10'}`}>
                  <div className="text-3xl font-serif text-forest">{m.year}</div>
                  <p className="text-charcoal/75 mt-1">{m.text}</p>
                </div>
                <div className="hidden md:block"></div>
                <span className="absolute left-4 md:left-1/2 top-2 w-3 h-3 rounded-full bg-gold -translate-x-1/2 ring-4 ring-cream"></span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
