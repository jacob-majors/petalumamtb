import type { Metadata } from "next";
import ScrollReveal from "@/components/scroll-reveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Team Costs",
  description: "Full cost breakdown for joining the Petaluma Composite Mountain Bike Team.",
};

const requiredFees = [
  { item: "National Interscholastic Cycling Association (NICA)", amount: "$50" },
  { item: "NorCal League", amount: "$60" },
  { item: "Petaluma Composite Team (includes jersey)", amount: "$200" },
];

const optionalFees = [
  { item: "Optional Races (4 races × $55/ea)", amount: "$220" },
];

export default function CostsPage() {
  return (
    <div className="min-h-screen pt-16">
      <div className="relative bg-gradient-to-b from-[#1a0e00] to-[#111111] py-20 overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
          <Link href="/parents" className="text-xs text-white/30 hover:text-white/60 mb-4 inline-flex items-center gap-1 transition-colors">
            ← Parents Hub
          </Link>
          <p className="text-xs font-semibold text-[#F5A623] uppercase tracking-widest mb-3">Finances</p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Team Costs</h1>
          <p className="text-white/50">Full fee breakdown for the 2025 season.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        {/* Required */}
        <ScrollReveal>
          <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-white/5">
              <h2 className="font-black text-white">Required Fees</h2>
            </div>
            <div className="divide-y divide-white/5">
              {requiredFees.map((fee) => (
                <div key={fee.item} className="px-6 py-4 flex items-center justify-between gap-4">
                  <p className="text-white/70 text-sm">{fee.item}</p>
                  <span className="text-white font-bold flex-shrink-0">{fee.amount}</span>
                </div>
              ))}
              <div className="px-6 py-4 flex items-center justify-between gap-4 bg-[#D4830A]/10">
                <p className="text-white font-bold">Subtotal</p>
                <span className="text-[#F5A623] font-black text-lg">$310</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Optional */}
        <ScrollReveal>
          <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-white/5">
              <h2 className="font-black text-white">Optional Racing Fees</h2>
            </div>
            <div className="divide-y divide-white/5">
              {optionalFees.map((fee) => (
                <div key={fee.item} className="px-6 py-4 flex items-center justify-between gap-4">
                  <p className="text-white/70 text-sm">{fee.item}</p>
                  <span className="text-white font-bold flex-shrink-0">{fee.amount}</span>
                </div>
              ))}
              <div className="px-6 py-4 flex items-center justify-between gap-4 bg-[#c4875a]/10">
                <p className="text-white font-bold">Total with Racing</p>
                <span className="text-[#c4875a] font-black text-lg">$530</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Additional costs */}
        <ScrollReveal>
          <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-6">
            <h2 className="font-black text-white mb-3">Additional Expenses</h2>
            <p className="text-white/50 text-sm leading-relaxed mb-3">
              The above totals exclude the cost of travel, food, bike, gear, and spirit wear.
              Mountain biking is not an inexpensive sport, but bikes retain value and can be passed
              down between siblings.
            </p>
            <p className="text-white/50 text-sm leading-relaxed">
              See the <Link href="/parents/gear" className="text-[#F5A623] hover:underline">Bike & Gear</Link> guide
              for what to buy and where to shop locally.
            </p>
          </div>
        </ScrollReveal>

        {/* Bike drive */}
        <ScrollReveal>
          <div className="bg-gradient-to-br from-[#2d1a1a] to-[#1c1515] border border-[#c45a5a]/20 rounded-2xl p-6">
            <h2 className="font-black text-white mb-2">Bike Assistance Program</h2>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              Our Bike Drive program helps at-risk youth access the sport. Selected applicants receive a new
              bike and helmet, with notifications and distribution in late fall / early December. If cost is a
              barrier for your family, please reach out — no kid should miss out.
            </p>
            <a
              href="mailto:admin@petalumamtb.org"
              className="text-sm text-[#c45a5a] font-semibold hover:underline"
            >
              Contact us about assistance →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
