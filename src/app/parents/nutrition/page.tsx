import type { Metadata } from "next";
import ScrollReveal from "@/components/scroll-reveal";
import Link from "next/link";

export const metadata: Metadata = { title: "Ride Nutrition" };

export default function NutritionPage() {
  return (
    <div className="min-h-screen pt-16">
      <div className="relative bg-gradient-to-b from-[#1a1a2e] to-[#0E0A06] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link href="/parents" className="text-xs text-white/30 hover:text-white/60 mb-4 inline-flex items-center gap-1 transition-colors">← Parents Hub</Link>
          <p className="text-xs font-semibold text-[#a06bc4] uppercase tracking-widest mb-3">Fueling Performance</p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Ride Nutrition</h1>
          <p className="text-white/50">How to fuel young athletes for 1.5–3 hour mountain bike rides.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        <ScrollReveal>
          <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6">
            <h2 className="font-black text-white text-lg mb-3">Before the Ride</h2>
            <p className="text-white/50 text-sm leading-relaxed mb-3">
              Eat a meal <strong className="text-white">1–2 hours before</strong> riding. Focus on foods
              combining protein and carbohydrates. Riding on an empty stomach causes early fatigue and
              affects the whole group&apos;s pace.
            </p>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {["Oatmeal + banana", "Eggs + toast", "Yogurt + granola", "PB&J sandwich", "Rice + beans", "Pasta + protein"].map((food) => (
                <div key={food} className="bg-[#0E0A06] rounded-lg px-3 py-2 text-sm text-white/60 flex items-center gap-2">
                  <span className="w-1 h-1 bg-[#a06bc4] rounded-full" />{food}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6">
            <h2 className="font-black text-white text-lg mb-3">During the Ride</h2>
            <p className="text-white/50 text-sm leading-relaxed mb-3">
              Coaches sometimes provide snacks as motivation on tough climbs, but supplies are limited.
              Bring portable snacks that fit in a hydration pack — minimal packaging, easy to eat on the move.
            </p>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {["Clif bars", "Trail mix", "Dates", "Bananas", "Energy chews", "Dried fruit"].map((food) => (
                <div key={food} className="bg-[#0E0A06] rounded-lg px-3 py-2 text-sm text-white/60 flex items-center gap-2">
                  <span className="w-1 h-1 bg-[#a06bc4] rounded-full" />{food}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6">
            <h2 className="font-black text-white text-lg mb-3">Hydration</h2>
            <p className="text-white/50 text-sm leading-relaxed mb-3">
              Dehydration often hits without warning and causes bonking mid-ride. Pre-hydrate before showing
              up, and carry <strong className="text-white">at least 1.5–2L of water</strong> in a hydration pack.
              For longer or hotter rides, electrolytes help.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Osmo", "Nuun", "Skratch", "Liquid IV", "Plain water (always fine)"].map((drink) => (
                <span key={drink} className="px-3 py-1 bg-[#a06bc4]/10 border border-[#a06bc4]/20 rounded-full text-xs text-[#a06bc4]">
                  {drink}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
