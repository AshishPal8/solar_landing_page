import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import house from "../assets/house.jpeg";
import agriculture from "../assets/agriculture.png";
import commercial from "../assets/commercial.png";

const cases = [
  {
    id: "house",
    label: "Residential",
    title: "Solar for Every Home",
    desc: "From apartments to villas — we design rooftop systems that slash your electricity bills and pay for themselves in under 4 years.",
    icon: "🏠",
    features: [
      "Net metering enabled",
      "App monitoring",
      "25-yr warranty",
      "EMI from ₹999/mo",
    ],
    gradient: "from-[#1a4f30] to-[#2d7a4f]",
    accentBg: "bg-green-pale",
    accentText: "text-green",
    stat: "₹3,800",
    statLabel: "avg monthly saving",
    image: house,
  },
  {
    id: "farm",
    label: "Agricultural",
    title: "Power Your Fields, Not Just Lights",
    desc: "Solar-powered irrigation pumps, cold storage and agri-equipment. Run your farm 18 hours a day on clean energy — zero fuel cost.",
    icon: "🌾",
    features: [
      "Pump automation",
      "Govt subsidy eligible",
      "Drip integration",
      "Remote monitoring",
    ],
    gradient: "from-[#7a4f1a] to-[#c87820]",
    accentBg: "bg-solar-pale",
    accentText: "text-solar",
    stat: "18 hrs",
    statLabel: "daily solar runtime",
    image: agriculture,
  },
  {
    id: "commercial",
    label: "Commercial",
    title: "Industrial Scale, Industrial Savings",
    desc: "Factories, malls, hospitals and data centres. We build turnkey solar plants from 50 kWp to 10 MWp with guaranteed uptime.",
    icon: "🏢",
    features: [
      "EPC turnkey",
      "O&M included",
      "PPA financing",
      "SCADA dashboards",
    ],
    gradient: "from-[#1a2f4f] to-[#2d4f8a]",
    accentBg: "bg-blue-50",
    accentText: "text-blue-600",
    stat: "3.5 yrs",
    statLabel: "avg ROI payback",
    image: commercial,
  },
];

export default function UseCases() {
  const [active, setActive] = useState(0);
  const c = cases[active];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-2 text-solar font-bold text-xs uppercase tracking-widest mb-3">
              <span className="w-5 h-[2px] bg-solar" /> Our Solutions
            </div>
            <h2 className="font-syne font-extrabold text-4xl md:text-5xl tracking-[-2px] text-dark">
              Solar for <span className="text-green">Every Space</span>
            </h2>
          </div>
          <p className="text-[#666] max-w-sm leading-relaxed text-[0.95rem]">
            Whether it's a home, a farm or a factory floor — SolarVerse has a
            solution engineered for you.
          </p>
        </div>

        {/* Tab row */}
        <div className="flex gap-2 mb-8 border-b border-gray-100 pb-0">
          {cases.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-3 font-semibold text-sm transition-all duration-200 border-b-2 -mb-px cursor-pointer
                ${active === i ? "border-green text-green" : "border-transparent text-gray-400 hover:text-gray-600"}`}
            >
              <span className="text-base">{c.icon}</span>
              {c.label}
            </button>
          ))}
        </div>

        {/* Content panel */}
        <div
          key={c.id}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
          style={{ animation: "fadeSlide 0.5s ease" }}
        >
          {/* Left: text */}
          <div>
            <h3 className="font-syne font-extrabold text-3xl md:text-4xl tracking-tight text-dark mb-4 leading-tight">
              {c.title}
            </h3>
            <p className="text-[#666] leading-relaxed mb-8 text-[0.97rem]">
              {c.desc}
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {c.features.map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-2 text-sm text-dark font-medium"
                >
                  <span className="w-5 h-5 rounded-full bg-green-pale text-green flex items-center justify-center text-xs flex-shrink-0">
                    ✓
                  </span>
                  {f}
                </div>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 bg-dark hover:bg-green text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 hover:shadow-[0_8px_24px_rgba(45,122,79,0.3)] hover:-translate-y-0.5 text-sm"
            >
              Explore {c.label} Solar
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Right: visual card */}
          <div
            className={`rounded-3xl bg-gradient-to-br ${c.gradient} text-white relative overflow-hidden min-h-[320px] flex flex-col justify-between`}
          >
            {/* Background decoration */}
            {/* <div className="absolute top-0 right-0 text-[10rem] opacity-10 leading-none select-none">
              {c.icon}
            </div>
            <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-white/5" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-white/5" /> */}

            {/* Big stat */}
            {/* <div>
              <p className="text-white/60 text-xs uppercase tracking-widest mb-1">
                Key Metric
              </p>
              <p className="font-syne font-extrabold text-5xl tracking-tight">
                {c.stat}
              </p>
              <p className="text-white/70 text-sm mt-1">{c.statLabel}</p>
            </div> */}

            {/* Mini features */}
            {/* <div className="grid grid-cols-2 gap-3">
              {c.features.slice(0, 4).map((f) => (
                <div
                  key={f}
                  className="bg-white/10 rounded-xl px-3 py-2.5 text-xs font-medium text-white/90"
                >
                  {f}
                </div>
              ))}
            </div> */}
            <img src={c.image} alt="" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateX(16px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
