import type { Metadata } from "next";
import ScrollReveal from "@/components/scroll-reveal";
import Link from "next/link";

export const metadata: Metadata = { title: "Calendar" };

const schedule = [
  { month: "December", events: ["Season kickoff / orientation", "First practice rides at Helen Putnam", "Optional Tuesday/Thursday extra sessions begin"] },
  { month: "January", events: ["Weekly Wednesday & Saturday practices", "Bike skills clinic", "Team gear orders open"] },
  { month: "February", events: ["Race 1 — NorCal League (TBD location)", "Trail maintenance volunteer day", "Jr Devo sessions continue"] },
  { month: "March", events: ["Race 2 — NorCal League (TBD location)", "Spring break adjusted schedule", "Bike maintenance clinic with Mike's Bikes"] },
  { month: "April", events: ["Race 3 — NorCal League (TBD location)", "Helen Putnam loop event", "Final skill development sessions"] },
  { month: "May", events: ["Race 4 — NorCal League (TBD location)", "End-of-season celebration", "Team photos"] },
];

export default function CalendarPage() {
  return (
    <div className="min-h-screen pt-16">
      <div className="relative bg-gradient-to-b from-[#1a0e00] to-[#111111] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link href="/parents" className="text-xs text-white/30 hover:text-white/60 mb-4 inline-flex items-center gap-1 transition-colors">← Parents Hub</Link>
          <p className="text-xs font-semibold text-[#F5A623] uppercase tracking-widest mb-3">2025 Season</p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Calendar</h1>
          <p className="text-white/50">Season overview December 2024 through May 2025.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        {/* Regular schedule */}
        <ScrollReveal>
          <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-6 mb-10">
            <h2 className="font-black text-white mb-4">Regular Practice Schedule</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { day: "Wednesday", time: "4:00–6:00 PM", loc: "Helen Putnam / Annadel" },
                { day: "Saturday", time: "9:00 AM–12:00 PM", loc: "Helen Putnam / Annadel" },
                { day: "Tuesday", time: "Optional", loc: "Extra session" },
                { day: "Thursday", time: "Optional", loc: "Extra session" },
              ].map((s) => (
                <div key={s.day} className="bg-[#111111] rounded-xl p-4">
                  <p className="font-bold text-white">{s.day}</p>
                  <p className="text-[#F5A623] text-sm font-semibold">{s.time}</p>
                  <p className="text-white/30 text-xs mt-0.5">{s.loc}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Monthly breakdown */}
        <div className="space-y-4">
          {schedule.map((month, i) => (
            <ScrollReveal key={month.month} delay={i * 60}>
              <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-white/5 flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#F5A623] rounded-full" />
                  <h3 className="font-black text-white">{month.month}</h3>
                </div>
                <ul className="divide-y divide-white/5">
                  {month.events.map((event) => (
                    <li key={event} className="px-6 py-3 text-sm text-white/60 flex items-center gap-3">
                      <span className="w-1 h-1 bg-white/20 rounded-full flex-shrink-0" />
                      {event}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <p className="text-center text-white/30 text-xs mt-10">
            Exact race locations and dates are announced by the NorCal League.
            Follow <a href="https://www.instagram.com/petalumamtb/" target="_blank" rel="noopener noreferrer" className="text-[#F5A623] hover:underline">@petalumamtb</a> for updates.
          </p>
        </ScrollReveal>
      </div>
    </div>
  );
}
