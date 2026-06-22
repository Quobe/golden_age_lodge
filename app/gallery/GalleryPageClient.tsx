"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CldImage } from "next-cloudinary";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { lodgeImages } from "@/lib/cloudinary";

const categories = ["all", "rooms", "lounge", "garden", "dining", "conference", "bar"] as const;
type Cat = typeof categories[number];

export default function GalleryPageClient() {
  const [active, setActive] = useState<Cat>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = active === "all"
    ? lodgeImages.gallery
    : lodgeImages.gallery.filter((img) => img.cat === active);

  const prev = () =>
    setLightboxIdx((i) => (i === null ? null : i === 0 ? filtered.length - 1 : i - 1));
  const next = () =>
    setLightboxIdx((i) => (i === null ? null : i === filtered.length - 1 ? 0 : i + 1));

  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-center justify-center mt-16">
        <div className="absolute inset-0">
          <CldImage
            src="lodge/gallery/4"
            alt="Gallery hero"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative text-center text-white">
          <p className="uppercase tracking-widest text-[#C9A84C] text-xs font-medium mb-3">Explore</p>
          <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-6xl font-bold">Gallery</h1>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="py-10 bg-[#F5EFE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-colors ${
                  active === cat
                    ? "bg-[#C1652A] text-white"
                    : "bg-white text-[#2C2C2C]/60 hover:bg-[#E8DDD0]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry grid */}
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            <AnimatePresence>
              {filtered.map(({ src, alt }, i) => (
                <motion.div
                  key={src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="relative overflow-hidden rounded-xl cursor-pointer group break-inside-avoid"
                  style={{ aspectRatio: i % 3 === 0 ? "4/5" : "4/3" }}
                  onClick={() => setLightboxIdx(i)}
                >
                  <CldImage
                    src={src}
                    alt={alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 33vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close"
          >
            <X size={32} />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
          >
            <ChevronLeft size={40} />
          </button>
          <div
            className="relative w-[85vw] max-w-4xl"
            style={{ aspectRatio: "4/3" }}
            onClick={(e) => e.stopPropagation()}
          >
            <CldImage
              src={filtered[lightboxIdx].src}
              alt={filtered[lightboxIdx].alt}
              fill
              className="object-contain"
              sizes="85vw"
            />
          </div>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
          >
            <ChevronRight size={40} />
          </button>
          <p className="absolute bottom-6 text-white/50 text-sm">
            {lightboxIdx + 1} / {filtered.length}
          </p>
        </div>
      )}
    </>
  );
}
