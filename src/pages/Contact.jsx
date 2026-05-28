import { useState } from 'react'
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle2 } from 'lucide-react'
import content from '../data/content.json'

export default function Contact() {
  const { contact, brand } = content
  const [form, setForm] = useState({ name: '', phone: '', project: contact.projectsList[0] })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = `Hi Swastiik Realty,%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AProject Interest: ${form.project}`
    window.open(`https://wa.me/${brand.whatsapp}?text=${text}`, '_blank')
    setSent(true)
  }

  return (
    <div>
      <section className="bg-forest text-cream">
        <div className="container-px max-w-7xl mx-auto py-16 md:py-24">
          <span className="eyebrow !text-gold-light">{contact.eyebrow}</span>
          <h1 className="text-4xl md:text-5xl font-serif">{contact.title}</h1>
          <p className="text-cream/80 mt-4 max-w-2xl">{contact.body}</p>
        </div>
      </section>

      <section className="container-px max-w-7xl mx-auto py-16 grid lg:grid-cols-2 gap-10">
        <div className="space-y-5">
          <InfoCard icon={<Phone />} title="Call us" lines={[brand.phone]} href={`tel:${brand.phone}`} />
          <InfoCard icon={<MessageCircle />} title="WhatsApp" lines={[`+${brand.whatsapp}`]} href={`https://wa.me/${brand.whatsapp}`} accent />
          <InfoCard icon={<Mail />} title="Email" lines={[brand.email]} href={`mailto:${brand.email}`} />
          <InfoCard icon={<MapPin />} title="Office" lines={[brand.address]} />
          <div className="rounded-2xl overflow-hidden border border-ivory aspect-video">
            <iframe
              title="Swastiik Realty Office"
              src={brand.mapEmbed}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-ivory p-7 md:p-10 h-fit">
          {sent ? (
            <div className="text-center py-10">
              <CheckCircle2 size={48} className="text-forest mx-auto mb-4" />
              <h3 className="text-2xl font-serif text-forest mb-2">Thank you!</h3>
              <p className="text-charcoal/70">We've opened WhatsApp for you. Our team will reply shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h3 className="text-2xl font-serif text-forest">Quick Inquiry</h3>
              <Field label="Name">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input"
                  placeholder="Your full name"
                />
              </Field>
              <Field label="Phone Number">
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="input"
                  placeholder="+91 9XXXXXXXXX"
                />
              </Field>
              <Field label="Project Interest">
                <select
                  value={form.project}
                  onChange={(e) => setForm({ ...form, project: e.target.value })}
                  className="input"
                >
                  {contact.projectsList.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </Field>
              <button type="submit" className="btn-primary w-full justify-center">
                Send via WhatsApp <Send size={16} />
              </button>
              <p className="text-xs text-charcoal/55 text-center">By submitting, you agree to be contacted by Swastiik Realty.</p>
            </form>
          )}
        </div>
      </section>

      <style>{`.input{ width:100%; border:1px solid #E8E2D5; background:#FAF7F2; border-radius:12px; padding:0.75rem 1rem; font-size:0.95rem; outline:none; transition:all .2s; } .input:focus{ border-color:#0F4C3A; background:#fff; }`}</style>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-charcoal/60 font-semibold">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  )
}

function InfoCard({ icon, title, lines, href, accent }) {
  const Wrapper = href ? 'a' : 'div'
  return (
    <Wrapper href={href} className={`flex items-start gap-4 p-5 rounded-2xl border transition ${accent ? 'bg-gold/10 border-gold/30 hover:bg-gold/20' : 'bg-white border-ivory hover:border-forest/30'}`}>
      <span className={`w-11 h-11 rounded-xl grid place-items-center shrink-0 ${accent ? 'bg-gold text-forest' : 'bg-forest/10 text-forest'}`}>{icon}</span>
      <div>
        <div className="text-xs uppercase tracking-wider text-charcoal/55 font-semibold">{title}</div>
        {lines.map((l, i) => <div key={i} className="text-charcoal font-medium">{l}</div>)}
      </div>
    </Wrapper>
  )
}
