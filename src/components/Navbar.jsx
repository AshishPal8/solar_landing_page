import { useState, useEffect } from 'react'
import { Sun, Menu, X } from 'lucide-react'

const links = ['Home', 'Solutions', 'Technology', 'Projects', 'About', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.08)]' : 'bg-transparent'
    }`}>
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 h-[70px] flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-green flex items-center justify-center">
            <Sun size={18} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="font-syne font-extrabold text-xl tracking-tight text-dark">
            Solar<span className="text-solar">Verse</span>
          </span>
        </div>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8">
          {links.map(l => (
            <li key={l}>
              <a href="#" className="text-[0.88rem] font-medium text-[#555] hover:text-green transition-colors duration-200">
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#" className="text-[0.88rem] font-medium text-[#555] hover:text-green transition-colors">
            Login
          </a>
          <a href="#" className="bg-solar hover:bg-solar-light text-white text-[0.88rem] font-semibold px-5 py-2 rounded-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(240,124,32,0.3)]">
            Get Free Quote
          </a>
        </div>

        {/* Hamburger */}
        <button className="md:hidden text-dark" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map(l => (
            <a key={l} href="#" className="text-sm font-medium text-[#555] hover:text-green transition-colors">
              {l}
            </a>
          ))}
          <a href="#" className="bg-solar text-white text-sm font-semibold px-5 py-2.5 rounded-full text-center mt-2">
            Get Free Quote
          </a>
        </div>
      )}
    </nav>
  )
}
