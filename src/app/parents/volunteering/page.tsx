import type { Metadata } from "next";
import ScrollReveal from "@/components/scroll-reveal";
import Link from "next/link";

export const metadata: Metadata = { title: "Volunteering" };

export default function VolunteeringPage() {
  return (
    <div className="min-h-screen pt-16">
      <div className="relative bg-gradient-to-b from-[#1a0a0a] to-[#111111] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link href="/parents" className="text-xs text-white/30 hover:text-white/60 mb-4 inline-flex items-center gap-1 transition-colors">← Parents Hub</Link>
          <p className="text-xs font-semibold text-[#c45a5a] uppercase tracking-widest mb-3">Give Back</p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Volunteering</h1>
          <p className="text-white/50">Petaluma Composite is 100% volunteer-run. Here&apos;s how to help.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        <ScrollReveal>
          <div className="bg-[#1a1a1a] border border-[#c45a5a]/20 rounded-2xl p-6">
            <p className="text-white/60 text-sm leading-relaxed">
              Our coaches have trained, gotten certified, and ride every week entirely on their own time.
              The organization runs because passionate people show up. If you can give even a few hours a
              season, it makes a real difference.
            </p>
          </div>
        </ScrollReveal>

        {[
          {
            title: "Coach / Ride Leader",
            time: "Every practice",
            desc: "Parents must obtain at least a Level 1 NICA certification to ride with the team throughout the season. Requires ~2–3 hours: risk management webinar, concussion training, and on-bike skills instruction.",
            cta: { label: "Email Coach Aaron", href: "mailto:amajors@petalumamtb.org" },
          },
          {
            title: "Team Manager",
            time: "Seasonal",
            desc: "Work with the head coach on planning and coordination. Responsibilities include organizing events, communicating with parents, assisting at rides, and handling registration paperwork.",
            cta: { label: "Contact us", href: "mailto:admin@petalumamtb.org" },
          },
          {
            title: "Race Day Helper",
            time: "Race weekends",
            desc: "Race weekends need extra hands for pit zone setup/teardown and food prep. This is the most flexible volunteer role — no certification required.",
            cta: { label: "Sign up", href: "mailto:admin@petalumamtb.org" },
          },
        ].map((role, i) => (
          <ScrollReveal key={role.title} delay={i * 80}>
            <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-6">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-black text-white text-lg">{role.title}</h2>
                <span className="flex-shrink-0 text-xs text-white/30 bg-white/5 px-2 py-1 rounded-full">{role.time}</span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-4">{role.desc}</p>
              <a href={role.cta.href} className="text-sm text-[#c45a5a] font-semibold hover:underline">
                {role.cta.label} →
              </a>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
