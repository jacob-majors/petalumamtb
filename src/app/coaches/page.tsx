export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import Image from "next/image";
import { getDb } from "@/lib/db";
import { coaches } from "@/lib/schema";
import { asc } from "drizzle-orm";
import ScrollReveal from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "Coaches",
  description: "Meet the certified coaches of the Petaluma Composite Mountain Bike Team.",
};

const levelColors: Record<string, string> = {
  "Level 1": "bg-[#3d2e1a] text-[#c4875a] border-[#c4875a]/30",
  "Level 2": "bg-[#0a1220] text-[#5a9ec4] border-[#5a9ec4]/30",
  "Level 3": "bg-[#120a00] text-[#F5A800] border-[#F5A800]/30",
};

export default async function CoachesPage() {
  let allCoaches: typeof coaches.$inferSelect[] = [];
  try {
    allCoaches = await getDb().select().from(coaches).orderBy(asc(coaches.order));
  } catch {
    // DB not yet configured
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <div className="relative bg-gradient-to-b from-[#160A00] to-[#0E0A06] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #5a9ec4 0, #5a9ec4 1px, transparent 0, transparent 50%)`,
            backgroundSize: "20px 20px",
          }}
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <p className="text-xs font-semibold text-[#5a9ec4] uppercase tracking-widest mb-3">NICA Certified</p>
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-5">Coach Bios</h1>
          <p className="text-lg text-white/50 max-w-2xl leading-relaxed">
            Our coaches are NICA-certified volunteers who give their time, expertise, and passion to develop
            the next generation of riders.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
        {allCoaches.length === 0 ? (
          <div className="text-center py-24 text-white/30">
            <p className="text-lg font-semibold mb-2">No coaches yet</p>
            <p className="text-sm">Run <code className="bg-white/5 px-1.5 py-0.5 rounded">npm run db:seed</code> to load coach data.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCoaches.map((coach, i) => (
              <ScrollReveal key={coach.id} delay={i * 80}>
                <div className="bg-[#160A00] border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-all duration-300 group h-full flex flex-col">
                  {/* Photo */}
                  <div className="relative h-56 bg-[#0E0A06] overflow-hidden">
                    {coach.imageUrl ? (
                      <Image
                        src={coach.imageUrl}
                        alt={coach.name}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-[#E85D04]/20 flex items-center justify-center text-3xl font-black text-[#E85D04]">
                          {coach.name[0]}
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#160A00] to-transparent" />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <h2 className="text-lg font-black text-white leading-tight">{coach.name}</h2>
                        <p className="text-white/40 text-sm">{coach.title}</p>
                      </div>
                      <span
                        className={`flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold border ${levelColors[coach.level] ?? "bg-white/5 text-white/40 border-white/10"}`}
                      >
                        {coach.level}
                      </span>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed flex-1">{coach.bio}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* NICA info */}
        <ScrollReveal>
          <div className="mt-16 bg-[#160A00] border border-white/5 rounded-2xl p-8">
            <h3 className="text-lg font-black text-white mb-3">Want to Coach?</h3>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              Petaluma Composite is 100% volunteer-run. Parents and community members are welcome to become
              certified ride leaders. Level 1 certification takes just 2–3 hours including risk management
              and on-bike skills training.
            </p>
            <a
              href="mailto:amajors@petalumamtb.org"
              className="inline-flex items-center gap-2 text-[#F5A800] font-semibold text-sm hover:underline"
            >
              Contact Coach Aaron →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
