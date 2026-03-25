import type { Metadata } from "next";
import ScrollReveal from "@/components/scroll-reveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bike & Gear",
  description: "What bike to get, required gear, and maintenance kit for Petaluma MTB Team riders.",
};

const requiredGear = [
  "Helmet (replace if over 2 years old or after any impact)",
  "Full-finger gloves",
  "Padded bike shorts",
  "Breathable, non-cotton shirt",
  "Lightweight cycling jacket",
  "Hydration pack or water bottle",
  "Spare inner tube (correct size)",
  "Multi-tool with tire levers",
];

const maintenanceKit = [
  "Tubeless tire plug kit",
  "Hand pump (Crankbrothers Klic recommended)",
  "CO2 canisters with inflator",
  "Inner tubes (size-appropriate)",
  "Patch kit",
  "Multi-tool with chain breaker",
];

const shops = [
  { name: "Big Bowl Bike Shop", location: "Petaluma", url: "https://bigbowlbikeshop.com/" },
  { name: "Mike's Bikes", location: "Petaluma / Bay Area", url: "#" },
  { name: "Smith & Bergen Bicycles", location: "Petaluma", url: "#" },
  { name: "NorCal Bike Sport", location: "Santa Rosa", url: "#" },
];

export default function GearPage() {
  return (
    <div className="min-h-screen pt-16">
      <div className="relative bg-gradient-to-b from-[#1a0e00] to-[#0E0A06] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link href="/parents" className="text-xs text-white/30 hover:text-white/60 mb-4 inline-flex items-center gap-1 transition-colors">← Parents Hub</Link>
          <p className="text-xs font-semibold text-[#c4875a] uppercase tracking-widest mb-3">Equipment</p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Bike & Gear</h1>
          <p className="text-white/50">What to buy, what to bring, and how to stay self-sufficient on the trail.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        {/* Bike requirements */}
        <ScrollReveal>
          <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6">
            <h2 className="font-black text-white text-lg mb-4">Bike Requirements</h2>
            <div className="space-y-4">
              {[
                { title: "Disc Brakes", required: true, desc: "Non-negotiable. Hydraulic disc brakes are preferred for stopping power in all conditions, especially mud." },
                { title: "Quick Release or Thru-Axle", required: true, desc: "Required for trail-side flat repairs. Without them, you can't fix a flat without tools coaches don't carry." },
                { title: "27.5\" or 29\" Wheels", required: false, desc: "Recommended for riders 5+ feet tall. Avoid 24\" wheels for most high schoolers." },
                { title: "Hardtail Frame", required: false, desc: "Front suspension only. Trail or cross-country style. Great value-to-performance ratio for developing riders." },
                { title: "1× Drivetrain", required: false, desc: "Optional but recommended — simpler and lighter than 2× or 3× systems." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className={`flex-shrink-0 mt-0.5 px-1.5 py-0.5 text-xs font-bold rounded ${item.required ? "bg-[#c4875a]/20 text-[#c4875a]" : "bg-white/5 text-white/30"}`}>
                    {item.required ? "REQ" : "OPT"}
                  </span>
                  <div>
                    <p className="text-white font-semibold text-sm">{item.title}</p>
                    <p className="text-white/40 text-xs leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Required gear */}
        <ScrollReveal>
          <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6">
            <h2 className="font-black text-white text-lg mb-4">Required Gear — Every Ride</h2>
            <ul className="grid sm:grid-cols-2 gap-2">
              {requiredGear.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-white/60">
                  <span className="w-1.5 h-1.5 bg-[#c4875a] rounded-full mt-1.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        {/* Maintenance kit */}
        <ScrollReveal>
          <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6">
            <h2 className="font-black text-white text-lg mb-2">Trail Maintenance Kit</h2>
            <p className="text-white/40 text-sm mb-4">
              We teach every rider to handle flats, broken chains, and drivetrain adjustments independently.
            </p>
            <ul className="space-y-2">
              {maintenanceKit.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-white/60">
                  <span className="w-1.5 h-1.5 bg-[#5a9ec4] rounded-full mt-1.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        {/* Local shops */}
        <ScrollReveal>
          <div className="bg-[#160A00] border border-white/5 rounded-2xl p-6">
            <h2 className="font-black text-white text-lg mb-4">Local Bike Shops</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {shops.map((shop) => (
                <a
                  key={shop.name}
                  href={shop.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0E0A06] rounded-xl p-4 hover:bg-[#160A00] transition-colors group"
                >
                  <p className="font-bold text-white text-sm group-hover:text-[#c4875a] transition-colors">{shop.name}</p>
                  <p className="text-white/30 text-xs">{shop.location}</p>
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
