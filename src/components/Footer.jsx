import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react'
import content from '../data/content.json'

export default function Footer() {
  const { brand, footer } = content
  return (
    <footer className="bg-forest-dark text-cream/90 mt-20">
      <div className="container-px max-w-7xl mx-auto py-14 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-9 h-9 rounded-full bg-gold text-forest grid place-items-center font-serif font-bold">S</span>
            <span className="font-serif text-xl font-semibold">{brand.logoText} Realty</span>
          </div>
          <p className="text-sm text-cream/70 leading-relaxed">{footer.tagline}</p>
        </div>

        <div>
          <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {footer.quickLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="text-cream/80 hover:text-gold">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
          <ul className="space-y-3 text-sm text-cream/80">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0" /> {brand.address}</li>
            <li className="flex items-center gap-2"><Phone size={16} /> <a href={`tel:${brand.phone}`}>{brand.phone}</a></li>
            <li className="flex items-center gap-2"><Mail size={16} /> <a href={`mailto:${brand.email}`}>{brand.email}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">Follow</h4>
          <div className="flex gap-3">
            <a href={brand.social.instagram} className="w-9 h-9 rounded-full border border-cream/20 grid place-items-center hover:bg-gold hover:text-forest hover:border-gold"><Instagram size={16} /></a>
            <a href={brand.social.facebook} className="w-9 h-9 rounded-full border border-cream/20 grid place-items-center hover:bg-gold hover:text-forest hover:border-gold"><Facebook size={16} /></a>
            <a href={brand.social.youtube} className="w-9 h-9 rounded-full border border-cream/20 grid place-items-center hover:bg-gold hover:text-forest hover:border-gold"><Youtube size={16} /></a>
          </div>
          <p className="mt-6 text-xs text-cream/60">{footer.rera}</p>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-px max-w-7xl mx-auto py-5 text-xs text-cream/60 flex flex-col sm:flex-row gap-2 justify-between">
          <span>{footer.copyright}</span>
          <span>Designed with care for Ahmedabad.</span>
        </div>
      </div>
    </footer>
  )
}
