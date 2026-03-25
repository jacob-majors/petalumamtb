import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, Trophy, Mountain, Heart, ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";
import Hills from "@/components/hills";

const stats = [
  { value: "20+", label: "Years Running" },
  { value: "6–12", label: "Grade Levels" },
  { value: "4", label: "Races / Season" },
  { value: "100%", label: "Volunteer Run" },
];

const values = [
  { icon: Heart,    title: "Fun",         desc: "Every ride should bring joy. We build lifelong love for the sport." },
  { icon: Users,    title: "Inclusivity", desc: "All skill levels welcome. No rider gets left behind." },
  { icon: Mountain, title: "Community",   desc: "Trail stewardship, teamwork, and Petaluma pride." },
  { icon: Trophy,   title: "Equity",      desc: "Bike assistance programs ensure every kid can ride." },
];

const highlights = [
  {
    title: "Join the Team",
    desc: "Open to all Petaluma-area students in grades 6–12. No experience needed — just bring your bike and your stoke.",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSdXI7AT6QFgUc59K8WGJBWyjWdfGnuEMqAFFqJB44u9pJ4e7w/viewform",
    external: true,
    cta: "Register for 2026",
    accent: "#E85D04",
  },
  {
    title: "Season Schedule",
    desc: "December through May. Wednesday & Saturday rides at Helen Putnam and Annadel State Park.",
    href: "/parents/calendar",
    external: false,
    cta: "View Calendar",
    accent: "#F5A800",
  },
  {
    title: "What to Expect",
    desc: "NICA-certified coaches, progressive skill development, and 4 NorCal League races per season.",
    href: "/parents/expectations",
    external: false,
    cta: "Learn More",
    accent: "#F2C078",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0E0A06]">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Sky gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#200C00] via-[#160800] to-[#0E0A06]" />

        {/* Warm horizon glow */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2
          bg-gradient-to-t from-[#E85D04]/15 via-[#CC3B00]/6 to-transparent pointer-events-none" />

        {/* Subtle dot grain */}
        <div className="absolute inset-0 opacity-[0.018] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, #F5A800 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Layered hills landscape — subtle */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none" className="w-full"
            style={{ display: "block", height: "clamp(140px, 30vw, 260px)" }}>
            {/* Hill 5 — farthest */}
            <path d="M0,140 C200,80 400,60 600,100 C800,140 1000,70 1200,100 C1350,125 1420,90 1440,110 L1440,320 L0,320 Z"
              fill="#CC3B00" opacity="0.18" />
            {/* Hill 4 */}
            <path d="M0,165 C180,110 360,90 560,135 C760,180 940,105 1140,135 C1300,160 1400,120 1440,140 L1440,320 L0,320 Z"
              fill="#A02800" opacity="0.32" />
            {/* Hill 3 */}
            <path d="M0,190 C140,145 300,125 480,165 C660,205 840,140 1040,168 C1200,192 1360,155 1440,172 L1440,320 L0,320 Z"
              fill="#7A3010" opacity="0.5" />
            {/* Hill 2 */}
            <path d="M0,220 C120,180 280,162 440,200 C600,238 780,175 960,205 C1120,232 1280,190 1440,210 L1440,320 L0,320 Z"
              fill="#5A2008" opacity="0.8" />
            {/* Hill 1 — foreground */}
            <path d="M0,258 C100,225 240,210 400,245 C560,280 720,228 900,252 C1080,276 1260,238 1440,258 L1440,320 L0,320 Z"
              fill="#3D1500" />
            {/* Vineyard rows — subtle */}
            {Array.from({ length: 22 }).map((_, i) => (
              <line key={i}
                x1={i * 66} y1="268"
                x2={i * 66 - 30} y2="320"
                stroke="#2A0E00" strokeWidth="1" opacity="0.35"
              />
            ))}
            {/* Oak trees on mid hills */}
            {[160, 420, 700, 980, 1240].map((x, i) => (
              <g key={i} transform={`translate(${x}, ${192 + (i % 2) * 14})`}>
                <rect x="-2" y="12" width="4" height="20" fill="#2A1000" opacity="0.6" />
                <ellipse cx="0" cy="8" rx="15" ry="12" fill="#2A1000" opacity="0.6" />
                <ellipse cx="-8" cy="13" rx="10" ry="8" fill="#2A1000" opacity="0.6" />
                <ellipse cx="8" cy="13" rx="10" ry="8" fill="#2A1000" opacity="0.6" />
              </g>
            ))}
          </svg>
        </div>

        {/* Rooster silhouette */}
        <div className="absolute pointer-events-none"
          style={{ bottom: "clamp(90px,20vw,180px)", left: "clamp(16px,6vw,80px)", opacity: 0.5 }}>
          <svg viewBox="0 0 90 130" style={{ width: "clamp(38px,7vw,65px)", height: "auto" }} fill="#1A0800">
            <ellipse cx="45" cy="90" rx="24" ry="30" />
            <circle cx="45" cy="47" r="16" />
            <path d="M36,34 L40,20 L44,31 L48,17 L52,30 L56,22 L53,35 Z" />
            <path d="M59,50 L72,53 L59,57 Z" />
            <path d="M24,78 C7,60 1,43 10,32 C14,54 24,66 24,78 Z" />
            <path d="M21,85 C1,72 -4,53 7,41 C12,63 21,75 21,85 Z" />
          </svg>
        </div>

        {/* Hero text */}
        <div className="relative z-10 max-w-4xl mx-auto px-5 text-center"
          style={{ paddingBottom: "clamp(130px,26vw,240px)" }}>

          <div className="inline-flex items-center gap-2 px-3 py-1.5
            bg-[#E85D04]/15 border border-[#E85D04]/35 rounded-full
            text-[10px] sm:text-xs font-bold text-[#F5A800] uppercase tracking-widest mb-5 sm:mb-7">
            <span className="w-1.5 h-1.5 bg-[#E85D04] rounded-full animate-pulse" />
            NorCal League · Repack Region
          </div>

          <h1 className="text-[clamp(2.2rem,9vw,5.5rem)] font-black text-white leading-[1.05] tracking-tight mb-3 sm:mb-4">
            PETALUMA<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5C842] via-[#F5A800] to-[#E85D04]">
              COMPOSITE
            </span>
          </h1>

          <p className="text-sm sm:text-base text-white/55 max-w-sm sm:max-w-md mx-auto leading-relaxed mb-2">
            Youth mountain biking · Grades 6–12 · Petaluma, CA
          </p>
          <p className="text-xs sm:text-sm text-[#F5A800]/60 font-semibold mb-7 sm:mb-9">
            P-Town Hot Wings · #morekidsonbikes
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm sm:max-w-none mx-auto">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSdXI7AT6QFgUc59K8WGJBWyjWdfGnuEMqAFFqJB44u9pJ4e7w/viewform"
              target="_blank" rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2 px-6 py-3.5
                bg-[#E85D04] hover:bg-[#F5A800] text-white font-bold rounded-2xl
                transition-all text-sm shadow-lg shadow-[#E85D04]/30 active:scale-[0.97]">
              Register for 2026
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <Link href="/about"
              className="flex items-center justify-center gap-2 px-6 py-3.5
                bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#E85D04]/40
                text-white font-semibold rounded-2xl transition-all text-sm active:scale-[0.97]">
              Our Story
            </Link>
          </div>
        </div>

        <div className="absolute z-10 left-1/2 -translate-x-1/2 text-white/25 animate-bounce"
          style={{ bottom: "clamp(130px,23vw,200px)" }}>
          <ChevronDown className="w-5 h-5" />
        </div>
      </section>

      {/* ── STATS ── */}
      <ScrollReveal>
        <section className="border-y border-[#E85D04]/12 bg-[#160A00]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center py-1">
                <div className="text-2xl sm:text-4xl font-black text-white mb-0.5">{s.value}</div>
                <div className="text-[10px] sm:text-xs text-[#F5A800]/55 uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ── MISSION ── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-24">
        <ScrollReveal>
          <div className="grid md:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div>
              <p className="text-xs font-bold text-[#E85D04] uppercase tracking-widest mb-3 sm:mb-4">Our Mission</p>
              <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight mb-4 sm:mb-6">
                More kids on bikes.<br className="hidden sm:block" /> More time on trails.
              </h2>
              <p className="text-white/50 leading-relaxed mb-4 text-sm sm:text-base">
                Founded in 2004 as a small bike club at Casa Grande High School, Petaluma Composite
                has grown into a full NICA-affiliated team competing in the NorCal League&apos;s Repack Region.
                We&apos;re also known as the P-Town Hot Wings — and we ride just as hard as the name suggests.
              </p>
              <p className="text-white/50 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
                We believe mountain biking builds resilience, focus, and friendships that last a lifetime.
                Every rider — regardless of ability or experience — has a place on this team.
              </p>
              <Link href="/about"
                className="inline-flex items-center gap-2 text-[#F5A800] font-semibold text-sm hover:gap-3 transition-all">
                Read our full history <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {values.map((v, i) => (
                <ScrollReveal key={v.title} delay={i * 70}>
                  <div className="bg-[#160A00] border border-[#E85D04]/10 rounded-2xl p-4 sm:p-5
                    hover:border-[#E85D04]/30 transition-colors group h-full">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#E85D04]/10 rounded-xl flex items-center justify-center
                      mb-3 group-hover:bg-[#E85D04]/20 transition-colors">
                      <v.icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#E85D04]" />
                    </div>
                    <h3 className="font-bold text-white text-sm mb-1">{v.title}</h3>
                    <p className="text-white/40 text-xs leading-relaxed">{v.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── HILLS DIVIDER ── */}
      <Hills className="h-[60px] sm:h-[90px]" />

      {/* ── HIGHLIGHTS ── */}
      <section className="bg-[#160A00] py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-xs font-bold text-[#E85D04] uppercase tracking-widest mb-1.5 text-center">Get Started</p>
            <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-7 sm:mb-10">
              Everything you need to know
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-4">
            {highlights.map((h, i) => (
              <ScrollReveal key={h.title} delay={i * 90}>
                <div className="bg-[#0E0A06] border border-white/5 hover:border-[#E85D04]/25 rounded-2xl p-5
                  transition-all duration-300 h-full flex flex-col group">
                  <h3 className="font-black text-white text-base sm:text-lg mb-2">{h.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-5 flex-1">{h.desc}</p>
                  {h.external ? (
                    <a href={h.href} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-bold
                        group-hover:gap-2.5 transition-all active:scale-95"
                      style={{ color: h.accent }}>
                      {h.cta} <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link href={h.href}
                      className="inline-flex items-center gap-1.5 text-sm font-bold
                        group-hover:gap-2.5 transition-all"
                      style={{ color: h.accent }}>
                      {h.cta} <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── HILLS (flipped) ── */}
      <div className="bg-[#160A00]">
        <Hills flip className="h-[60px] sm:h-[90px]" />
      </div>

      {/* ── ABOUT SNIPPET ── */}
      <ScrollReveal>
        <section className="px-4 sm:px-6 py-14 sm:py-20 max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6 hover:border-[#E85D04]/20 transition-colors">
              <div className="text-[#E85D04] font-black text-3xl mb-1">NICA</div>
              <p className="text-white/50 text-sm leading-relaxed">All coaches are NICA-certified. We follow the National Interscholastic Cycling Association&apos;s best practices for safe, inclusive youth racing.</p>
            </div>
            <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6 hover:border-[#E85D04]/20 transition-colors">
              <div className="text-[#F5A800] font-black text-3xl mb-1">Repack</div>
              <p className="text-white/50 text-sm leading-relaxed">We compete in the NorCal League&apos;s Repack Region — home of some of the best MTB trails in the country, right in our backyard.</p>
            </div>
            <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6 hover:border-[#E85D04]/20 transition-colors">
              <div className="text-[#F2C078] font-black text-3xl mb-1">Trails</div>
              <p className="text-white/50 text-sm leading-relaxed">Helen Putnam, Annadel, and beyond. We ride and steward the local trails we love, giving back to the community that hosts us.</p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── CTA BANNER ── */}
      <ScrollReveal>
        <section className="px-4 sm:px-6 pb-16 sm:pb-28 max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#A02800] via-[#E85D04] to-[#F5A800]" />
            {/* Vineyard line overlay */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.06]" preserveAspectRatio="none"
              viewBox="0 0 400 200">
              {Array.from({ length: 22 }).map((_, i) => (
                <line key={i} x1={i * 20} y1="0" x2={i * 20 - 50} y2="200" stroke="#fff" strokeWidth="1.5" />
              ))}
            </svg>
            {/* Rolling hill bottom */}
            <svg className="absolute bottom-0 left-0 right-0 w-full opacity-20" viewBox="0 0 400 50"
              preserveAspectRatio="none">
              <path d="M0,20 C80,5 160,0 240,18 C320,36 360,12 400,22 L400,50 L0,50 Z" fill="#3D1500" />
            </svg>

            <div className="relative z-10 text-center px-5 py-10 sm:py-14">
              <h2 className="text-2xl sm:text-4xl font-black text-white mb-2">#morekidsonbikes</h2>
              <p className="text-white/80 text-sm sm:text-base mb-1 max-w-xs sm:max-w-sm mx-auto">
                Registration open for the 2026 season.
              </p>
              <p className="text-white/60 text-xs sm:text-sm mb-6 sm:mb-8">Grades 6–12 welcome. No experience needed.</p>
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSdXI7AT6QFgUc59K8WGJBWyjWdfGnuEMqAFFqJB44u9pJ4e7w/viewform"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5
                  bg-[#0E0A06] hover:bg-[#160A00] text-[#F5A800] font-black rounded-2xl
                  transition-colors text-sm shadow-xl active:scale-[0.97]">
                Register Now <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
