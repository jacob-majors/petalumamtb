import type { Metadata } from "next";
import ScrollReveal from "@/components/scroll-reveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Expectations",
  description: "Season schedule, practice commitment, and family responsibilities.",
};

export default function ExpectationsPage() {
  return (
    <div className="min-h-screen pt-16">
      <div className="relative bg-gradient-to-b from-[#1a0e00] to-[#0E0A06] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link href="/parents" className="text-xs text-white/30 hover:text-white/60 mb-4 inline-flex items-center gap-1 transition-colors">← Parents Hub</Link>
          <p className="text-xs font-semibold text-[#F5A800] uppercase tracking-widest mb-3">Commitment</p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Expectations</h1>
          <p className="text-white/50">What the season looks like and what we ask of riders and families.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        <ScrollReveal>
          <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6">
            <h2 className="font-black text-white text-lg mb-4">When is the season?</h2>
            <p className="text-white/50 text-sm leading-relaxed mb-3">
              The program runs <strong className="text-white">December through May</strong> with regular
              practice sessions at <strong className="text-white">Helen Putnam Regional Park</strong> and{" "}
              <strong className="text-white">Annadel State Park</strong>.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {[
                { day: "Wednesday", time: "4:00–6:00 PM", note: "Regular practice" },
                { day: "Saturday", time: "9:00 AM–12:00 PM", note: "Regular practice" },
                { day: "Tuesday", time: "Optional", note: "Extra sessions" },
                { day: "Thursday", time: "Optional", note: "Extra sessions" },
              ].map((s) => (
                <div key={s.day} className="bg-[#0E0A06] rounded-xl p-3">
                  <p className="font-bold text-white text-sm">{s.day}</p>
                  <p className="text-[#F5A800] text-xs font-semibold">{s.time}</p>
                  <p className="text-white/30 text-xs">{s.note}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6">
            <h2 className="font-black text-white text-lg mb-3">Racing</h2>
            <p className="text-white/50 text-sm leading-relaxed">
              The team attends <strong className="text-white">4 NorCal League races</strong> per season,
              which require travel — some families choose to camp overnight near the venue.
              Racing is optional but strongly encouraged. Each race entry is ~$55.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6">
            <h2 className="font-black text-white text-lg mb-3">Rider Commitment</h2>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              While fun-focused, the program expects meaningful participation. We ask that
              mountain biking be <strong className="text-white">a priority for your child</strong> during
              the season to develop it as a lifetime activity. Participants learn safety, trail etiquette,
              and bike mechanics alongside riding skills.
            </p>
            <p className="text-white/50 text-sm leading-relaxed">
              Our coaches are NICA-certified and trained in risk management and concussion protocols.
              <strong className="text-white"> Kids&apos; safety is our top priority.</strong>
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6">
            <h2 className="font-black text-white text-lg mb-3">Family Responsibilities</h2>
            <ul className="space-y-2.5">
              {[
                "Drop off and pick up riders on time",
                "Ensure riders arrive with a tuned bike, helmet, water, and snacks",
                "Support at races (volunteering encouraged)",
                "Consider becoming a certified coach or ride leader",
                "Participate in trail maintenance days when possible",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/60">
                  <span className="w-1.5 h-1.5 bg-[#F5A800] rounded-full mt-1.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
