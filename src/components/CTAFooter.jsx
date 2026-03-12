import { ArrowRight, Sun, Phone, Mail, MapPin } from 'lucide-react'

export function CTA() {
  return (
    <section className="py-28 bg-dark relative overflow-hidden">
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(45,122,79,0.25) 0%, transparent 70%)' }}
        />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(240,124,32,0.12) 0%, transparent 70%)' }}
        />
      </div>

      {/* Dot grid */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <div className="inline-block bg-solar/15 text-solar-light border border-solar/20 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest mb-6">
          🌞 Start Your Solar Journey
        </div>

        <h2 className="font-syne font-extrabold text-5xl md:text-6xl tracking-[-3px] text-white mb-5 leading-[1.02]">
          Ready to <span className="text-solar">Power Up?</span>
        </h2>

        <p className="text-white/55 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Get a free site survey and customised solar proposal. No obligation, no pressure — just honest advice from India's most trusted solar company.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#" className="group bg-solar hover:bg-solar-light text-white font-bold px-8 py-4 rounded-full flex items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(240,124,32,0.4)] text-[0.97rem]">
            Get Free Quote
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="tel:1800-123-4567" className="border-2 border-white/20 hover:border-white/50 text-white font-semibold px-8 py-4 rounded-full flex items-center justify-center gap-2.5 transition-all duration-200 text-[0.97rem]">
            <Phone size={16} />
            1800-123-4567
          </a>
        </div>

        {/* Trust line */}
        <p className="text-white/30 text-xs mt-8">Trusted by 10,000+ homeowners & businesses across India</p>
      </div>
    </section>
  )
}

export function Footer() {
  const links = {
    Solutions: ['Residential Solar', 'Agricultural Solar', 'Commercial Solar', 'Solar Water Pumps', 'Off-Grid Systems'],
    Company: ['About Us', 'Our Projects', 'Blog', 'Press', 'Careers'],
    Support: ['FAQ', 'Installation Guide', 'Warranty', 'Service Request', 'Contact'],
  }

  return (
    <footer className="bg-[#0d0d0d] border-t border-white/5">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-green flex items-center justify-center">
                <Sun size={20} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="font-syne font-extrabold text-xl tracking-tight text-white">
                Solar<span className="text-solar">Verse</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Powering India's clean energy transition — one rooftop, one farm, one factory at a time.
            </p>
            <div className="flex flex-col gap-2">
              {[
                { icon: <Phone size={13}/>, text: '1800-123-4567 (Toll Free)' },
                { icon: <Mail size={13}/>, text: 'hello@solarverse.in' },
                { icon: <MapPin size={13}/>, text: 'Mumbai · Delhi · Bengaluru · Hyderabad' },
              ].map(c => (
                <div key={c.text} className="flex items-center gap-2 text-white/40 text-xs">
                  <span className="text-green">{c.icon}</span>
                  {c.text}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <p className="text-white font-syne font-bold text-sm mb-4">{cat}</p>
              <ul className="flex flex-col gap-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-white/40 hover:text-green text-xs transition-colors duration-150">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/8">
          <p className="text-white/25 text-xs">© 2025 SolarVerse Energy Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy', 'Terms', 'Cookies'].map(l => (
              <a key={l} href="#" className="text-white/25 hover:text-white/60 text-xs transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
