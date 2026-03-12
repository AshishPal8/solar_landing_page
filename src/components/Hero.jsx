import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Play, ChevronLeft, ChevronRight, Zap, Leaf, TrendingUp } from 'lucide-react'

const slides = [
  {
    tag: 'Residential Solar',
    title: ['Power Your', 'Home with', 'Clean Energy'],
    highlight: 2,
    desc: 'Transform your rooftop into a personal power plant. Cut electricity bills by up to 90% with our premium residential solar systems.',
    badge1: { icon: '⚡', label: 'Energy Generated', val: '12.4 kWh', sub: '+8% today' },
    badge2: { icon: '💰', label: 'Monthly Savings', val: '₹4,200', sub: 'avg household' },
    badge3: { icon: '🌱', label: 'CO₂ Offset', val: '2.1 T', sub: 'this year' },
    gradFrom: '#e8f5ee',
    gradTo: '#fff8f0',
    accentColor: '#2d7a4f',
    orbColor1: '#3fa06a',
    orbColor2: '#f07c20',
  },
  {
    tag: 'Agricultural Solar',
    title: ['Solar Power', 'for Smarter', 'Farming'],
    highlight: 2,
    desc: 'Run irrigation pumps, cold storage and farm equipment on solar. Reduce operational costs and boost your harvest yield.',
    badge1: { icon: '🌾', label: 'Pump Runtime', val: '18 hrs', sub: 'solar powered' },
    badge2: { icon: '💧', label: 'Water Pumped', val: '45,000 L', sub: 'per day' },
    badge3: { icon: '📈', label: 'Yield Increase', val: '+32%', sub: 'avg reported' },
    gradFrom: '#f0f9f4',
    gradTo: '#fffbf0',
    accentColor: '#2d7a4f',
    orbColor1: '#f07c20',
    orbColor2: '#2d7a4f',
  },
  {
    tag: 'Commercial Solar',
    title: ['Scale Up', 'with Industrial', 'Solar Plants'],
    highlight: 1,
    desc: 'From factories to commercial complexes — we design, install and maintain large-scale solar plants that deliver serious ROI.',
    badge1: { icon: '🏭', label: 'Plant Capacity', val: '500 kWp', sub: 'per unit' },
    badge2: { icon: '⚙️', label: 'Uptime', val: '99.6%', sub: 'guaranteed' },
    badge3: { icon: '🔋', label: 'ROI Period', val: '3.5 yrs', sub: 'industry avg' },
    gradFrom: '#edf3ff',
    gradTo: '#fff3e8',
    accentColor: '#3b5fe2',
    orbColor1: '#4a70f0',
    orbColor2: '#f07c20',
  },
]

function FloatCard({ icon, label, val, sub, delay = '0s', className = '' }) {
  return (
    <div
      className={`absolute bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] p-4 min-w-[150px] animate-float ${className}`}
      style={{ animationDelay: delay }}
    >
      <div className="text-2xl mb-1">{icon}</div>
      <p className="text-xs text-gray-400 font-medium">{label}</p>
      <p className="font-syne font-bold text-xl text-dark leading-tight">{val}</p>
      <p className="text-xs text-green font-medium mt-0.5">{sub}</p>
    </div>
  )
}

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [animKey, setAnimKey] = useState(0)
  const intervalRef = useRef(null)

  const goTo = (idx) => {
    setCurrent(idx)
    setAnimKey(k => k + 1)
  }

  const next = () => goTo((current + 1) % slides.length)
  const prev = () => goTo((current - 1 + slides.length) % slides.length)

  useEffect(() => {
    intervalRef.current = setInterval(next, 6000)
    return () => clearInterval(intervalRef.current)
  }, [current])

  const s = slides[current]

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-[70px]">
      {/* Animated background */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{ background: `linear-gradient(135deg, ${s.gradFrom} 0%, #f8f7f4 50%, ${s.gradTo} 100%)` }}
      />

      {/* Decorative circles */}
      <div className="absolute top-20 right-[10%] w-[500px] h-[500px] opacity-10 pointer-events-none">
        <div className="absolute inset-0 rounded-full border-2 border-green animate-spin-slow" />
        <div className="absolute inset-6 rounded-full border border-solar animate-spin-reverse" />
        <div className="absolute inset-16 rounded-full border border-green/50 animate-spin-fast" />
      </div>

      {/* Grid dots pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(circle, #2d7a4f 1px, transparent 1px)', backgroundSize: '32px 32px' }}
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">

          {/* LEFT: Content */}
          <div key={animKey}>
            {/* Tag */}
            <div className="inline-flex items-center gap-2 bg-green-pale text-green rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest mb-6"
              style={{ animation: 'slideUp 0.6s 0.1s ease forwards', opacity: 0 }}>
              <span className="w-2 h-2 rounded-full bg-green animate-pulse" />
              {s.tag}
            </div>

            {/* Title */}
            <h1 className="font-syne font-extrabold leading-[1.04] tracking-[-3px] mb-6"
              style={{ fontSize: 'clamp(3rem, 5.5vw, 5.5rem)', animation: 'slideUp 0.7s 0.25s ease forwards', opacity: 0 }}>
              {s.title.map((line, i) => (
                <span key={i} className={`block ${i === s.highlight ? 'text-solar' : 'text-dark'}`}>
                  {line}
                </span>
              ))}
            </h1>

            {/* Description */}
            <p className="text-[#666] text-lg leading-relaxed max-w-xl mb-8 font-light"
              style={{ animation: 'slideUp 0.6s 0.45s ease forwards', opacity: 0 }}>
              {s.desc}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 items-center mb-10"
              style={{ animation: 'slideUp 0.6s 0.6s ease forwards', opacity: 0 }}>
              <a href="#explorer" className="group bg-green hover:bg-green-light text-white font-semibold px-7 py-3.5 rounded-full flex items-center gap-2.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(45,122,79,0.35)] text-[0.95rem]">
                Explore in 3D
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#" className="group flex items-center gap-3 text-dark hover:text-solar transition-colors text-[0.95rem] font-medium">
                <span className="w-11 h-11 rounded-full border-2 border-current flex items-center justify-center group-hover:bg-solar group-hover:border-solar group-hover:text-white transition-all duration-200">
                  <Play size={14} fill="currentColor" />
                </span>
                Watch Demo
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-6 flex-wrap"
              style={{ animation: 'slideUp 0.6s 0.75s ease forwards', opacity: 0 }}>
              {[
                { icon: <Zap size={14}/>, text: '10,000+ Installs' },
                { icon: <Leaf size={14}/>, text: 'ISO 9001 Certified' },
                { icon: <TrendingUp size={14}/>, text: '25-yr Warranty' },
              ].map(b => (
                <div key={b.text} className="flex items-center gap-1.5 text-xs font-semibold text-[#666]">
                  <span className="text-green">{b.icon}</span>
                  {b.text}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Visual orb + float cards */}
          <div className="relative hidden lg:flex items-center justify-center h-[520px]">
            {/* Orb */}
            <div className="relative animate-float">
              <div
                className="w-72 h-72 rounded-full shadow-2xl"
                style={{
                  background: `radial-gradient(circle at 35% 30%, white, ${s.orbColor1} 45%, ${s.orbColor2} 80%, #1a3a28)`,
                  boxShadow: `0 0 80px ${s.orbColor1}44, 0 0 160px ${s.orbColor2}22`,
                  transition: 'all 1s ease',
                }}
              >
                {/* Solar panel lines on orb */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 288 288">
                  {[60,100,140,180,220].map(y => (
                    <line key={y} x1="40" y1={y} x2="248" y2={y} stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
                  ))}
                  {[60,100,140,180,220].map(x => (
                    <line key={x} x1={x} y1="40" x2={x} y2="248" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
                  ))}
                </svg>
              </div>
              {/* Pulse rings */}
              <div className="absolute inset-0 rounded-full border-2 border-green/20 animate-ping" style={{animationDuration:'3s'}} />
            </div>

            {/* Float cards */}
            <FloatCard {...s.badge1} delay="0s" className="top-8 right-4" />
            <FloatCard {...s.badge2} delay="1.5s" className="bottom-16 right-0" />
            <FloatCard {...s.badge3} delay="3s" className="top-1/2 -translate-y-1/2 -left-4" />
          </div>
        </div>
      </div>

      {/* Slider controls */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-4 z-20">
        <button onClick={prev} className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-green hover:text-white transition-all">
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-7 bg-green' : 'w-2 bg-green/30'}`} />
          ))}
        </div>
        <button onClick={next} className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-green hover:text-white transition-all">
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Slide progress bar */}
      <div className="absolute bottom-0 left-0 h-[3px] bg-green transition-none"
        style={{ width: `${((current + 1) / slides.length) * 100}%`, transition: 'width 6s linear' }} />

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
