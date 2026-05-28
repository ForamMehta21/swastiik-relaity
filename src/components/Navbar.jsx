import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import content from '../data/content.json'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { brand, nav } = content

  return (
    <header className="sticky top-0 z-40 bg-cream/85 backdrop-blur border-b border-ivory">
      <div className="container-px max-w-7xl mx-auto flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full bg-forest text-cream grid place-items-center font-serif font-bold">S</span>
          <span className="font-serif text-xl text-forest font-semibold">{brand.logoText}</span>
          <span className="hidden sm:inline text-xs text-charcoal/60 ml-1">Realty</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive ? 'text-forest' : 'text-charcoal/70 hover:text-forest'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={`tel:${brand.phone}`} className="text-sm font-medium text-forest flex items-center gap-1.5">
            <Phone size={16} /> {brand.phone}
          </a>
          <Link to="/contact" className="btn-gold !py-2 !px-5 text-sm">Enquire</Link>
        </div>

        <button className="lg:hidden text-forest" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-ivory bg-cream">
          <div className="container-px max-w-7xl mx-auto py-4 flex flex-col gap-3">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-2 text-base font-medium ${isActive ? 'text-forest' : 'text-charcoal/80'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-gold !py-2 mt-2 justify-center">Enquire</Link>
          </div>
        </div>
      )}
    </header>
  )
}
