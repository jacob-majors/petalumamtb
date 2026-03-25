"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface Photo {
  id: number;
  caption: string;
  imageUrl: string;
  year: number | null;
  category: string | null;
}

const PAGE_SIZE = 6;

export default function PhotoGrid({ initialPhotos }: { initialPhotos: Photo[] }) {
  const [photos, setPhotos] = useState<Photo[]>(initialPhotos.slice(0, PAGE_SIZE));
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialPhotos.length > PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(() => {
    if (loading || !hasMore) return;
    setLoading(true);
    setTimeout(() => {
      const nextPage = page + 1;
      const start = nextPage * PAGE_SIZE - PAGE_SIZE;
      const end = nextPage * PAGE_SIZE;
      const next = initialPhotos.slice(start, end);
      setPhotos((prev) => [...prev, ...next]);
      setPage(nextPage);
      setHasMore(end < initialPhotos.length);
      setLoading(false);
    }, 400);
  }, [loading, hasMore, page, initialPhotos]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) loadMore(); },
      { threshold: 0.1 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore]);

  // Lightbox keyboard nav
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((prev) => prev !== null ? Math.min(prev + 1, photos.length - 1) : null);
      if (e.key === "ArrowLeft") setLightbox((prev) => prev !== null ? Math.max(prev - 1, 0) : null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightbox, photos.length]);

  return (
    <>
      {/* Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {photos.map((photo, i) => (
          <LazyPhoto
            key={photo.id}
            photo={photo}
            index={i}
            onClick={() => setLightbox(i)}
          />
        ))}
      </div>

      {/* Skeleton loaders */}
      {loading && (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4 mt-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="skeleton rounded-2xl break-inside-avoid"
              style={{ height: `${200 + i * 60}px` }}
            />
          ))}
        </div>
      )}

      {/* Sentinel */}
      <div ref={sentinelRef} className="h-10" />

      {!hasMore && photos.length > 0 && (
        <p className="text-center text-white/30 text-sm py-8">All photos loaded</p>
      )}

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X className="w-5 h-5" />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors disabled:opacity-20"
            onClick={(e) => { e.stopPropagation(); setLightbox((prev) => prev !== null ? Math.max(prev - 1, 0) : null); }}
            disabled={lightbox === 0}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors disabled:opacity-20"
            onClick={(e) => { e.stopPropagation(); setLightbox((prev) => prev !== null ? Math.min(prev + 1, photos.length - 1) : null); }}
            disabled={lightbox === photos.length - 1}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div
            className="max-w-4xl max-h-[85vh] flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-h-[75vh] rounded-2xl overflow-hidden">
              <Image
                src={photos[lightbox].imageUrl}
                alt={photos[lightbox].caption}
                width={1200}
                height={800}
                className="object-contain max-h-[75vh] w-auto mx-auto"
                unoptimized
              />
            </div>
            <div className="text-center">
              <p className="text-white font-semibold">{photos[lightbox].caption}</p>
              {photos[lightbox].year && (
                <p className="text-white/40 text-sm">{photos[lightbox].year}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function LazyPhoto({
  photo,
  index,
  onClick,
}: {
  photo: Photo;
  index: number;
  onClick: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 50);
          observer.unobserve(el);
        }
      },
      { threshold: 0.05, rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="break-inside-avoid mb-4"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
      }}
    >
      <button
        onClick={onClick}
        className="group relative w-full rounded-2xl overflow-hidden bg-[#1a1a1a] block"
      >
        {!loaded && <div className="skeleton absolute inset-0 rounded-2xl" style={{ minHeight: "200px" }} />}
        {visible && (
          <Image
            src={photo.imageUrl}
            alt={photo.caption}
            width={800}
            height={600}
            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
            onLoad={() => setLoaded(true)}
            unoptimized
          />
        )}
        {/* Caption overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <p className="text-white font-semibold text-sm">{photo.caption}</p>
          {photo.year && <p className="text-white/60 text-xs">{photo.year}</p>}
        </div>
      </button>
    </div>
  );
}
