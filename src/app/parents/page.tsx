import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, DollarSign, Calendar, Bike, Zap, Heart, Users } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "Parents",
  description: "Resources and information for parents of Petaluma Composite MTB Team riders.",
};

const sections = [
  { href: "/parents/costs", icon: DollarSign, title: "Team Costs", desc: "Full breakdown of fees including NICA, NorCal League, and team dues.", accent: "#F5A623" },
  { href: "/parents/expectations", icon: Calendar, title: "Expectations", desc: "Season schedule, practice times, race commitment, and family responsibilities.", accent: "#5a9ec4" },
  { href: "/parents/gear", icon: Bike, title: "Bike & Gear", desc: "What bike to buy, required gear list, and local shop recommendations.", accent: "#c4875a" },
  { href: "/parents/nutrition", icon: Zap, title: "Ride Nutrition", desc: "Pre-ride meals, snack ideas, and hydration strategy for young athletes.", accent: "#a06bc4" },
  { href: "/parents/volunteering", icon: Heart, title: "Volunteering", desc: "How to get certified, what roles are needed, and who to contact.", accent: "#c45a5a" },
  { href: "/parents/calendar", icon: Users, title: "Calendar", desc: "Full season schedule including practices, races, and team events.", accent: "#F5A623" },
];

export default function ParentsPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <div className="relative bg-gradient-to-b from-[#1a0e00] to-[#111111] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #F5A623 0, #F5A623 1px, transparent 0, transparent 50%)`,
            backgroundSize: "20px 20px",
          }}
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <p className="text-xs font-semibold text-[#F5A623] uppercase tracking-widest mb-3">For Families</p>
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-5">Parents Hub</h1>
          <p className="text-lg text-white/50 max-w-2xl leading-relaxed">
            Everything you need to know about getting your kid on the team and supporting them through the season.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
        {/* Why section */}
        <ScrollReveal>
          <div className="bg-[#1a1a1a] border border-white/5 rounded-3xl p-8 sm:p-12 mb-16">
            <h2 className="text-2xl font-black text-white mb-4">Why your kid should ride</h2>
            <p className="text-white/50 leading-relaxed mb-4">
              Mountain biking is one of the few lifetime sports that develops full-body fitness, mental toughness,
              and spatial awareness simultaneously. It&apos;s also just incredibly fun.
            </p>
            <p className="text-white/50 leading-relaxed">
              NICA research shows youth cyclists report higher academic performance, stronger peer relationships,
              and increased self-confidence compared to non-athlete peers. And unlike many youth sports,
              mountain biking stays with you forever.
            </p>
          </div>
        </ScrollReveal>

        {/* Sections grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sections.map((s, i) => (
            <ScrollReveal key={s.href} delay={i * 70}>
              <Link
                href={s.href}
                className="group bg-[#1a1a1a] border border-white/5 hover:border-white/10 rounded-2xl p-6 flex flex-col gap-4 transition-all duration-200 h-full"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                  style={{ background: `${s.accent}20` }}
                >
                  <s.icon className="w-5 h-5" style={{ color: s.accent }} />
                </div>
                <div className="flex-1">
                  <h3 className="font-black text-white mb-1.5">{s.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{s.desc}</p>
                </div>
                <div
                  className="flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all"
                  style={{ color: s.accent }}
                >
                  Read more <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        {/* Register CTA */}
        <ScrollReveal>
          <div className="mt-16 flex flex-col sm:flex-row items-center gap-6 bg-[#120a00] border border-[#D4830A]/30 rounded-2xl p-8">
            <div className="flex-1">
              <h3 className="font-black text-white text-xl mb-1">Ready to join?</h3>
              <p className="text-white/50 text-sm">
                Registration is open for the 2025 season. Rider must be in grades 6–12.
              </p>
            </div>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdXI7AT6QFgUc59K8WGJBWyjWdfGnuEMqAFFqJB44u9pJ4e7w/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 px-6 py-3 bg-[#D4830A] hover:bg-[#F5A623] text-white font-bold rounded-xl transition-colors text-sm"
            >
              Register for 2025
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
