import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { ArrowRight, Quote, Star } from 'lucide-react'
import content from '../data/content.json'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Home() {
  const { home, projects, testimonials, brand } = content
  const featured = projects.slice(0, 3)

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={home.hero.image} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/85 via-forest-dark/60 to-forest-dark/30" />
        </div>
        <div className="relative container-px max-w-7xl mx-auto py-28 md:py-40 text-cream">
          <span className="eyebrow !text-gold-light">{home.hero.eyebrow}</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-[1.1] max-w-3xl">
            {home.hero.title}
          </h1>
          <p className="mt-5 text-cream/85 text-lg max-w-2xl leading-relaxed">{home.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={home.hero.ctaPrimary.to} className="btn-gold">
              {home.hero.ctaPrimary.label} <ArrowRight size={16} />
            </Link>
            <Link to={home.hero.ctaSecondary.to} className="btn-outline !border-cream !text-cream hover:!bg-cream hover:!text-forest">
              {home.hero.ctaSecondary.label}
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-forest text-cream">
        <div className="container-px max-w-7xl mx-auto py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {home.stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl md:text-4xl font-serif text-gold-light">{s.value}</div>
              <div className="text-xs md:text-sm uppercase tracking-wider text-cream/70 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="container-px max-w-5xl mx-auto py-20 text-center">
        <span className="eyebrow">{home.intro.eyebrow}</span>
        <h2 className="section-title">{home.intro.title}</h2>
        <p className="mt-5 text-charcoal/70 text-lg leading-relaxed max-w-3xl mx-auto">{home.intro.body}</p>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="bg-ivory/60">
        <div className="container-px max-w-7xl mx-auto py-20">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="eyebrow">Featured Schemes</span>
              <h2 className="section-title">A look at our latest addresses.</h2>
            </div>
            <Link to="/projects" className="btn-outline">View All Projects <ArrowRight size={16} /></Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featured.map((p) => <ProjectCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="container-px max-w-7xl mx-auto py-20">
        <div className="text-center mb-14">
          <span className="eyebrow">Why Swastiik</span>
          <h2 className="section-title">Reasons families choose us.</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {home.trustElements.map((t) => {
            const Icon = Icons[t.icon] || Icons.Sparkles
            return (
              <div key={t.title} className="bg-white rounded-2xl p-7 shadow-card hover:shadow-soft transition border border-ivory">
                <div className="w-12 h-12 rounded-xl bg-forest/10 text-forest grid place-items-center mb-4">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-forest mb-1.5">{t.title}</h3>
                <p className="text-sm text-charcoal/70 leading-relaxed">{t.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-forest-dark text-cream">
        <div className="container-px max-w-7xl mx-auto py-20">
          <div className="text-center mb-14">
            <span className="eyebrow !text-gold-light">Testimonials</span>
            <h2 className="section-title !text-cream">Real homes. Real families.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-forest/40 border border-cream/10 rounded-2xl p-7">
                <Quote className="text-gold mb-3" size={28} />
                <p className="text-cream/90 leading-relaxed mb-5">"{t.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-cream">{t.name}</div>
                    <div className="text-xs text-cream/60">{t.project}</div>
                  </div>
                  <div className="flex gap-0.5 text-gold">
                    {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={14} fill="currentColor" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-px max-w-7xl mx-auto py-20">
        <div className="bg-gradient-to-br from-forest to-forest-light rounded-3xl p-10 md:p-16 text-cream text-center">
          <h2 className="text-3xl md:text-5xl font-serif mb-4">Ready to find your home?</h2>
          <p className="text-cream/80 max-w-2xl mx-auto mb-7">
            Our team is happy to walk you through availability, pricing and site visits across all 8 Swastiik schemes.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact" className="btn-gold">Schedule a Site Visit</Link>
            <a href={`https://wa.me/${brand.whatsapp}`} className="btn-outline !border-cream !text-cream hover:!bg-cream hover:!text-forest">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  )
}
