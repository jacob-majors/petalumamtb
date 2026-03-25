import type { Metadata } from "next";
import ScrollReveal from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "About",
  description: "The history and mission of the Petaluma Composite Mountain Bike Team.",
};

const timeline = [
  {
    year: "2004",
    title: "The Beginning",
    desc: "Scot Wigert, Vanessa Hauswald, and Yuri Hauswald started a small Bike Club at Casa Grande High School, driven by a shared passion for mountain biking and getting youth outdoors.",
  },
  {
    year: "2007",
    title: "First Race",
    desc: "The team competed in its first official NorCal League race at Fort Ord. A milestone that set the tone for years of racing ahead.",
  },
  {
    year: "2009",
    title: "League Growth",
    desc: "As Vanessa moved into a league director role, the team stabilized under coaches Erick Schleth and Matt Muldoon, growing steadily in size and skill.",
  },
  {
    year: "2011",
    title: "State Champs",
    desc: "One of the team's most celebrated seasons — riders reached the podium at state championships and put Petaluma on the NorCal map.",
  },
  {
    year: "2014",
    title: "JV Podium",
    desc: "Back-to-back strong seasons at venues like Laguna Seca. The team's JV division earned multiple podium finishes.",
  },
  {
    year: "2020",
    title: "New Leadership",
    desc: "Aaron Majors stepped in as head coach, bringing renewed energy and a mission to grow the team with more inclusivity and community focus.",
  },
  {
    year: "2023",
    title: "Today",
    desc: "With 7 certified coaches and a growing roster, Petaluma Composite competes in the Repack Region and runs clinics, volunteer trail days, and a bike assistance program.",
  },
];

export default function AboutPage() {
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <p className="text-xs font-semibold text-[#F5A623] uppercase tracking-widest mb-3">Since 2004</p>
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-5">Our Story</h1>
          <p className="text-lg text-white/50 max-w-2xl leading-relaxed">
            From a small bike club at Casa Grande High to a full NICA team with 7 coaches — two decades of
            getting Petaluma kids on bikes.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
        {/* Mission */}
        <ScrollReveal>
          <div className="bg-[#1a1a1a] border border-white/5 rounded-3xl p-8 sm:p-12 mb-20">
            <p className="text-xs font-semibold text-[#F5A623] uppercase tracking-widest mb-4">Mission</p>
            <blockquote className="text-2xl sm:text-3xl font-black text-white leading-tight">
              &ldquo;Building strong body, mind, character and community through inclusive interscholastic cycling.&rdquo;
            </blockquote>
            <div className="flex flex-wrap gap-2 mt-8">
              {["Fun", "Inclusivity", "Equity", "Respect", "Community"].map((v) => (
                <span
                  key={v}
                  className="px-3 py-1 bg-[#D4830A]/20 border border-[#D4830A]/30 rounded-full text-xs font-semibold text-[#F5A623] uppercase tracking-wider"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <ScrollReveal>
          <h2 className="text-2xl font-black text-white mb-10">Team History</h2>
        </ScrollReveal>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-[#D4830A] via-[#D4830A]/30 to-transparent" />

          <div className="space-y-10">
            {timeline.map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 80}>
                <div className="flex gap-6">
                  {/* Dot */}
                  <div className="flex-shrink-0 w-10 h-10 bg-[#1a1a1a] border-2 border-[#D4830A] rounded-full flex items-center justify-center z-10">
                    <div className="w-2 h-2 bg-[#F5A623] rounded-full" />
                  </div>
                  <div className="pb-4">
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="text-[#F5A623] font-black text-lg">{item.year}</span>
                      <span className="text-white font-bold">{item.title}</span>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* League context */}
        <ScrollReveal>
          <div className="mt-20 grid sm:grid-cols-3 gap-5">
            {[
              { label: "League", value: "NorCal / NICA", sub: "National Interscholastic Cycling Association" },
              { label: "Region", value: "Repack", sub: "Sonoma County area" },
              { label: "Location", value: "Petaluma, CA", sub: "Practices at Helen Putnam & Annadel" },
            ].map((item) => (
              <div key={item.label} className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-6 text-center">
                <p className="text-xs text-white/30 uppercase tracking-widest mb-2">{item.label}</p>
                <p className="text-xl font-black text-white mb-1">{item.value}</p>
                <p className="text-xs text-white/40">{item.sub}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Related teams */}
        <ScrollReveal>
          <div className="mt-16">
            <h3 className="text-lg font-black text-white mb-4">Related Programs in Sonoma County</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-5">
                <p className="text-xs text-[#F5A623] font-semibold uppercase tracking-widest mb-3">Sonoma County Teams</p>
                <ul className="space-y-1.5 text-sm text-white/60">
                  <li>Annadel Composite</li>
                  <li>West County MTB</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-5">
                <p className="text-xs text-[#F5A623] font-semibold uppercase tracking-widest mb-3">Younger Riders & All Girls</p>
                <ul className="space-y-1.5 text-sm text-white/60">
                  <li>Blue-Tailed Skinks</li>
                  <li>Little Bellas</li>
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
