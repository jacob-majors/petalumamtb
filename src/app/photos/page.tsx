export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { getDb } from "@/lib/db";
import { photos } from "@/lib/schema";
import { asc } from "drizzle-orm";
import PhotoGrid from "@/components/photo-grid";

export const metadata: Metadata = {
  title: "Photos & Videos",
  description: "Gallery of Petaluma Composite MTB Team rides, races, and events.",
};

export default async function PhotosPage() {
  let allPhotos: typeof photos.$inferSelect[] = [];
  try {
    allPhotos = await getDb().select().from(photos).orderBy(asc(photos.order));
  } catch {
    // DB not yet configured — show empty state
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <div className="relative bg-gradient-to-b from-[#1a1a2e] to-[#0E0A06] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(-45deg, #5a7ec4 0, #5a7ec4 1px, transparent 0, transparent 50%)`,
            backgroundSize: "20px 20px",
          }}
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <p className="text-xs font-semibold text-[#5a7ec4] uppercase tracking-widest mb-3">Gallery</p>
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-5">Photos & Videos</h1>
          <p className="text-lg text-white/50 max-w-2xl leading-relaxed">
            Rides, races, clinics, and team moments from 2007 to today. Scroll to load more.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        {/* YouTube channel */}
        <div className="flex items-center gap-4 bg-[#160A00] border border-white/5 rounded-2xl p-5 mb-12">
          <div className="w-10 h-10 bg-red-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-white font-semibold text-sm">Watch on YouTube</p>
            <p className="text-white/40 text-xs">Race recaps, team highlights, and more.</p>
          </div>
          <a
            href="https://youtube.com/@PetalumaCompositeMTB"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 border border-red-600/30 text-red-400 text-xs font-semibold rounded-xl transition-colors"
          >
            View Channel →
          </a>
        </div>

        {/* Upload CTA */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-black text-white">
            Team Gallery{" "}
            <span className="text-white/30 text-base font-normal">
              ({allPhotos.length} photos)
            </span>
          </h2>
          <a
            href="https://forms.gle/9TKPmTBA4UeRoyEB6"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#F5A800] border border-[#F5A800]/30 hover:border-[#F5A800]/60 px-3 py-1.5 rounded-lg transition-colors"
          >
            + Upload Photos
          </a>
        </div>

        {allPhotos.length === 0 ? (
          <div className="text-center py-24 text-white/30">
            <p className="text-lg font-semibold mb-2">No photos yet</p>
            <p className="text-sm">Run <code className="bg-white/5 px-1.5 py-0.5 rounded">npm run db:seed</code> to load sample photos.</p>
          </div>
        ) : (
          <PhotoGrid initialPhotos={allPhotos} />
        )}
      </div>
    </div>
  );
}
