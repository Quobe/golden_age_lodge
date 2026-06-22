"use client";

import { useState } from "react";
import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Maximize2, Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { lodgeImages } from "@/lib/cloudinary";
import { type RoomData } from "@/lib/rooms-data";

export default function RoomDetailClient({ room }: { room: RoomData }) {
  const images = lodgeImages.rooms[room.slug]?.images ?? [];
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = () => setActiveIdx((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setActiveIdx((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <>
      <div className="mt-16 pt-10 bg-[#F5EFE0] min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          {/* Back */}
          <Link
            href="/rooms"
            className="inline-flex items-center gap-1 text-[#C1652A] text-sm font-medium mb-8 hover:gap-2 transition-all"
          >
            <ChevronLeft size={16} /> Back to Rooms
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image gallery */}
            <div>
              <div
                className="relative rounded-2xl overflow-hidden cursor-pointer"
                style={{ aspectRatio: "4/3" }}
                onClick={() => setLightbox(true)}
              >
                <CldImage
                  src={images[activeIdx]}
                  alt={room.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                {images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); prev(); }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); next(); }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
                      aria-label="Next image"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>
              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-2 mt-3">
                  {images.map((src, i) => (
                    <button
                      key={src}
                      onClick={() => setActiveIdx(i)}
                      className={`relative w-16 h-12 rounded-lg overflow-hidden transition-all ${
                        i === activeIdx ? "ring-2 ring-[#C1652A]" : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      <CldImage
                        src={src}
                        alt={`${room.name} view ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Room info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-bold text-[#2C2C2C] mb-4">
                {room.name}
              </h1>

              <div className="flex items-center gap-6 text-[#2C2C2C]/60 text-sm mb-6">
                <span className="flex items-center gap-1.5"><Users size={16} /> {room.maxGuests} Guests</span>
                <span className="flex items-center gap-1.5"><Maximize2 size={16} /> {room.sizeM2}m²</span>
              </div>

              <div className="bg-[#C1652A]/10 border border-[#C1652A]/20 rounded-xl p-4 mb-6 inline-block">
                <span className="text-3xl font-bold text-[#C1652A]">K{room.pricePerNight}</span>
                <span className="text-[#2C2C2C]/60 text-sm ml-1">/ night</span>
              </div>

              <p className="text-[#2C2C2C]/70 leading-relaxed mb-8">{room.description}</p>

              <div className="mb-8">
                <h2 className="font-['Playfair_Display',Georgia,serif] font-bold text-lg text-[#2C2C2C] mb-4">
                  Amenities
                </h2>
                <ul className="grid grid-cols-2 gap-2">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-2 text-sm text-[#2C2C2C]/70">
                      <Check size={14} className="text-[#C1652A] shrink-0" /> {a}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/contact?room=${encodeURIComponent(room.name)}`}
                className="block w-full text-center bg-[#C1652A] hover:bg-[#a3531f] text-white font-bold py-4 rounded-full text-lg transition-colors"
              >
                Book This Room
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setLightbox(false)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white"
            onClick={() => setLightbox(false)}
            aria-label="Close lightbox"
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
          <div className="relative w-[90vw] max-w-4xl" style={{ aspectRatio: "4/3" }}>
            <CldImage
              src={images[activeIdx]}
              alt={room.name}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </>
  );
}
