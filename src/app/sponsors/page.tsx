import type { Metadata } from "next";
import ScrollReveal from "@/components/scroll-reveal";
import { ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Sponsors",
  description: "Thank you to our sponsors who make the Petaluma Composite MTB Team possible.",
};

const sponsors = [
  { id: 1, name: "Ohzone Inc",                year: 2025, websiteUrl: "https://www.ohzoneinc.com/" },
  { id: 2, name: "Wasden Clay Works",          year: 2025, websiteUrl: "https://www.instagram.com/wasden_clay_works/" },
  { id: 3, name: "Trails Alliance",            year: 2025, websiteUrl: "https://trailsalliance.org/" },
  { id: 4, name: "Lee's Body Shop",            year: 2025, websiteUrl: "https://www.yelp.com/biz/lees-body-shop-petaluma" },
  { id: 5, name: "Dunaway Paints",             year: 2025, websiteUrl: "https://dunawaypaints.com/" },
  { id: 6, name: "Jay and Bill's Tire Service",year: 2025, websiteUrl: "https://www.yelp.com/biz/jay-and-bills-tire-service-petaluma" },
  { id: 7, name: "Big Bowl Bike Shop",         year: 2024, websiteUrl: "https://bigbowlbikeshop.com/" },
  { id: 8, name: "Trails Alliance",            year: 2024, websiteUrl: "https://trailsalliance.org/" },
  { id: 9, name: "Debel Roofing Supply",       year: 2023, websiteUrl: "https://www.debelroofingsupply.com/" },
];

const years = [...new Set(sponsors.map((s) => s.year))].sort((a, b) => b - a);

export default function SponsorsPage() {
  const byYear = sponsors.reduce<Record<number, typeof sponsors>>((acc, s) => {
    if (!acc[s.year]) acc[s.year] = [];
    acc[s.year].push(s);
    return acc;
  }, {});

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <div className="relative bg-gradient-to-b from-[#1a0e00] to-[#0E0A06] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #c4875a 0, #c4875a 1px, transparent 0, transparent 50%)`,
            backgroundSize: "20px 20px",
          }}
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <p className="text-xs font-semibold text-[#c4875a] uppercase tracking-widest mb-3">Thank You</p>
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-5">Our Sponsors</h1>
          <p className="text-lg text-white/50 max-w-2xl leading-relaxed">
            These local businesses and organizations make it possible for Petaluma kids to race, ride, and grow.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
        <div className="space-y-16">
          {years.map((year) => (
            <div key={year}>
              <ScrollReveal>
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-2xl font-black text-white">{year} Sponsors</h2>
                  {year === years[0] && (
                    <span className="px-2.5 py-1 bg-[#c4875a]/20 border border-[#c4875a]/30 rounded-full text-xs font-semibold text-[#c4875a] uppercase tracking-wider">
                      Most Recent
                    </span>
                  )}
                  <div className="flex-1 h-px bg-white/5" />
                </div>
              </ScrollReveal>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {byYear[year].map((sponsor, i) => (
                  <ScrollReveal key={sponsor.id} delay={i * 60}>
                    <a
                      href={sponsor.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 bg-[#160A00] border border-white/5 hover:border-[#c4875a]/30 rounded-2xl p-5 transition-all duration-200"
                    >
                      <div className="w-14 h-14 bg-[#c4875a]/10 border border-[#c4875a]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-xl font-black text-[#c4875a]">{sponsor.name[0]}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-white text-sm group-hover:text-[#c4875a] transition-colors">
                          {sponsor.name}
                        </h3>
                        <p className="text-white/30 text-xs truncate mt-0.5 flex items-center gap-1">
                          <ExternalLink className="w-2.5 h-2.5 flex-shrink-0" />
                          {sponsor.websiteUrl.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]}
                        </p>
                      </div>
                    </a>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Become a sponsor */}
        <ScrollReveal>
          <div className="mt-20 bg-gradient-to-br from-[#1a0e00] to-[#110a00] border border-[#c4875a]/20 rounded-3xl p-10 text-center">
            <h3 className="text-2xl font-black text-white mb-3">Become a Sponsor</h3>
            <p className="text-white/50 text-sm max-w-lg mx-auto mb-6 leading-relaxed">
              Sponsoring Petaluma Composite means investing directly in youth athletics and the local community.
              Your support goes towards registration fees, gear, and our bike assistance program.
            </p>
            <a
              href="mailto:admin@petalumamtb.org"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#c4875a] hover:bg-[#d4975a] text-white font-bold rounded-xl transition-colors text-sm"
            >
              Get in Touch
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
