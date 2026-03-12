import {
  Shield,
  Zap,
  HeadphonesIcon,
  Award,
  TrendingUp,
  Leaf,
} from "lucide-react";

const features = [
  {
    icon: <Zap size={22} />,
    title: "Premium Tier-1 Panels",
    desc: "We only use Tier-1 panels from Tata, Adani & JA Solar — rated for 25+ year lifespan.",
    bg: "bg-solar-pale",
    color: "text-solar",
  },
  {
    icon: <Shield size={22} />,
    title: "10-Year Workmanship Warranty",
    desc: "Every installation is fully insured with a decade-long performance guarantee.",
    bg: "bg-green-pale",
    color: "text-green",
  },
  {
    icon: <HeadphonesIcon size={22} />,
    title: "24/7 Smart Monitoring",
    desc: "Track generation, savings and faults in real-time via our mobile app — any time, anywhere.",
    bg: "bg-blue-50",
    color: "text-blue-600",
  },
  {
    icon: <Award size={22} />,
    title: "MNRE & DISCOM Approved",
    desc: "We handle all government approvals, net-metering connections and subsidy paperwork.",
    bg: "bg-purple-50",
    color: "text-purple-600",
  },
  {
    icon: <TrendingUp size={22} />,
    title: "Zero-Cost EMI Options",
    desc: "Finance your solar system with 0% interest EMIs. Pay less than your current bill from Day 1.",
    bg: "bg-solar-pale",
    color: "text-solar",
  },
  {
    icon: <Leaf size={22} />,
    title: "Carbon Credit Benefits",
    desc: "Earn carbon credits and contribute to India's 500 GW renewable energy mission by 2030.",
    bg: "bg-green-pale",
    color: "text-green",
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-[#f4f8f5]">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <div className="flex items-center gap-2 text-solar font-bold text-xs uppercase tracking-widest mb-4">
              <span className="w-5 h-[2px] bg-solar" /> Why SolarVerse
            </div>
            <h2 className="font-syne font-extrabold text-4xl md:text-5xl tracking-[-2px] text-dark leading-[1.05] mb-5">
              Built Different.
              <br />
              <span className="text-green">Proven Results.</span>
            </h2>
            <p className="text-[#666] leading-relaxed text-[0.97rem] max-w-md">
              We're not just panel sellers. SolarVerse is an end-to-end clean
              energy partner — from site survey to commissioning to lifetime
              support.
            </p>
          </div>

          {/* Big highlight card */}
          <div className="bg-black rounded-3xl p-8 text-white relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 80% 20%, #2d7a4f, transparent 50%), radial-gradient(circle at 20% 80%, #f07c20, transparent 50%)",
              }}
            />
            <div className="relative">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-2">
                Customer savings to date
              </p>
              <p className="font-syne font-extrabold text-6xl tracking-[-3px] mb-1">
                ₹420<span className="text-solar">Cr</span>
              </p>
              <p className="text-white/60 text-sm mb-8">
                across 10,000+ happy customers
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { val: "280 MW", lbl: "Total Installed" },
                  { val: "99.6%", lbl: "System Uptime" },
                  { val: "4.9★", lbl: "Customer Rating" },
                  { val: "18 States", lbl: "Pan-India Presence" },
                ].map((s) => (
                  <div
                    key={s.val}
                    className="bg-white/8 rounded-xl p-3 border border-white/10"
                  >
                    <p className="font-syne font-bold text-xl text-white">
                      {s.val}
                    </p>
                    <p className="text-white/50 text-xs mt-0.5">{s.lbl}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1 group"
            >
              <div
                className={`w-12 h-12 rounded-xl ${f.bg} ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}
              >
                {f.icon}
              </div>
              <h3 className="font-syne font-bold text-base text-dark mb-2">
                {f.title}
              </h3>
              <p className="text-[#888] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
