import Link from "next/link";
import { ArrowRight, Users, Trophy, Mountain, Heart, ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";

const stats = [
  { value: "20+", label: "Years Running" },
  { value: "6–12", label: "Grade Levels" },
  { value: "4", label: "Races Per Season" },
  { value: "100%", label: "Volunteer Run" },
];

const values = [
  { icon: Heart, title: "Fun", desc: "Every ride should bring joy. We build lifelong love for the sport." },
  { icon: Users, title: "Inclusivity", desc: "All skill levels welcome. No rider gets left behind." },
  { icon: Mountain, title: "Community", desc: "Trail stewardship, teamwork, and Petaluma pride." },
  { icon: Trophy, title: "Equity", desc: "Bike assistance programs ensure every kid can ride." },
];

const highlights = [
  {
    title: "Join the Team",
    desc: "Open to all Petaluma-area students in grades 6–12. No experience needed — just a love of the outdoors.",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSdXI7AT6QFgUc59K8WGJBWyjWdfGnuEMqAFFqJB44u9pJ4e7w/viewform",
    external: true,
    cta: "Register for 2025",
    color: "from-[#2a1010] to-[#1a1010]",
    accent: "#F5A623",
  },
  {
    title: "Season Schedule",
    desc: "December through May. Wednesday and Saturday rides at Helen Putnam and Annadel State Park.",
    href: "/parents/calendar",
    external: false,
    cta: "View Calendar",
    color: "from-[#1a1a2a] to-[#111118]",
    accent: "#5a7ec4",
  },
  {
    title: "What to Expect",
    desc: "NICA-certified coaches, structured skill development, and 4 NorCal League races each season.",
    href: "/parents/expectations",
    external: false,
    cta: "Learn More",
    color: "from-[#1a1a1a] to-[#111111]",
    accent: "#c4875a",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0808] via-[#111111] to-[#111111]" />
        {/* Red glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#F5A623]/5 rounded-full blur-3xl pointer-events-none" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F5A623]/15 border border-[#F5A623]/30 rounded-full text-xs font-semibold text-[#F5A623] uppercase tracking-widest mb-8">
            <span className="w-1.5 h-1.5 bg-[#F5A623] rounded-full animate-pulse" />
            2025 Season Open — Register Now
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-none tracking-tight mb-6">
            RIDE.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5A623] to-[#D4830A]">
              GROW.
            </span>{" "}
            RIP.
          </h1>

          <p className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed mb-10">
            Petaluma&apos;s youth mountain bike team for grades 6–12. Part of the NorCal League / NICA.
            Building riders, building character, building community.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdXI7AT6QFgUc59K8WGJBWyjWdfGnuEMqAFFqJB44u9pJ4e7w/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2 px-7 py-3.5 bg-[#D4830A] hover:bg-[#F5A623] text-white font-bold rounded-2xl transition-all duration-200 text-sm shadow-lg shadow-[#F5A623]/20"
            >
              Register for 2025
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <Link
              href="/about"
              className="flex items-center justify-center gap-2 px-7 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-2xl transition-all duration-200 text-sm"
            >
              Our Story
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/20 animate-bounce">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </section>

      {/* Stats bar */}
      <ScrollReveal>
        <section className="border-y border-white/5 bg-[#1a1a1a]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-xs text-white/40 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Mission */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-24">
        <ScrollReveal>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-[#F5A623] uppercase tracking-widest mb-4">Our Mission</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-6">
                More kids on bikes. More time on trails.
              </h2>
              <p className="text-white/50 leading-relaxed mb-6">
                Founded in 2004 as a small bike club at Casa Grande High School, Petaluma Composite has grown
                into a full NICA-affiliated team competing in the NorCal League&apos;s Repack Region.
              </p>
              <p className="text-white/50 leading-relaxed mb-8">
                We believe mountain biking builds not just fitness, but resilience, focus, and friendships
                that last a lifetime. Every rider — regardless of ability or background — has a place on this team.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[#F5A623] font-semibold text-sm hover:gap-3 transition-all"
              >
                Read our full history <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {values.map((v, i) => (
                <ScrollReveal key={v.title} delay={i * 100}>
                  <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-5 hover:border-[#F5A623]/20 transition-colors group">
                    <div className="w-9 h-9 bg-[#F5A623]/10 rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#F5A623]/20 transition-colors">
                      <v.icon className="w-5 h-5 text-[#F5A623]" />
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

      {/* Highlights */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-24">
        <ScrollReveal>
          <p className="text-xs font-semibold text-[#F5A623] uppercase tracking-widest mb-2 text-center">Get Started</p>
          <h2 className="text-3xl font-black text-white text-center mb-10">Everything you need to know</h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-3 gap-5">
          {highlights.map((h, i) => (
            <ScrollReveal key={h.title} delay={i * 120}>
              <div className={`relative bg-gradient-to-br ${h.color} border border-white/5 rounded-2xl p-6 overflow-hidden group hover:border-white/10 transition-all duration-300 h-full flex flex-col`}>
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20" style={{ background: h.accent }} />
                <h3 className="font-black text-white text-lg mb-2 relative z-10">{h.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6 flex-1 relative z-10">{h.desc}</p>
                {h.external ? (
                  <a href={h.href} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold relative z-10 group-hover:gap-2.5 transition-all"
                    style={{ color: h.accent }}>
                    {h.cta} <ArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link href={h.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold relative z-10 group-hover:gap-2.5 transition-all"
                    style={{ color: h.accent }}>
                    {h.cta} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <ScrollReveal>
        <section className="mx-4 sm:mx-6 mb-24 max-w-5xl lg:mx-auto">
          <div className="relative bg-gradient-to-r from-[#D4830A] to-[#F5A623] rounded-3xl p-10 sm:p-14 overflow-hidden text-center">
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">#morekidsonbikes</h2>
              <p className="text-white/80 mb-8 max-w-lg mx-auto">
                Registration is open for the 2025 season. Rider must be enrolled in grades 6–12.
              </p>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdXI7AT6QFgUc59K8WGJBWyjWdfGnuEMqAFFqJB44u9pJ4e7w/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#D4830A] font-black rounded-2xl hover:bg-[#f0ece4] transition-colors text-sm shadow-xl"
              >
                Register Now <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
