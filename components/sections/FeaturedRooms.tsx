"use client";

import { motion } from "framer-motion";
import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { Users, Maximize2, ArrowRight } from "lucide-react";
import { lodgeImages } from "@/lib/cloudinary";
import { roomsData } from "@/lib/rooms-data";

const featuredSlugs = ["premium-double", "executive-suite", "romance-canopy"];

export default function FeaturedRooms() {
  const featured = roomsData.filter((r) => featuredSlugs.includes(r.slug));

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
        >
          <div>
            <h2 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-3">
              Featured Rooms
            </h2>
            <p className="text-[#2C2C2C]/60 text-lg">
              A selection of our most-loved spaces.
            </p>
          </div>
          <Link
            href="/rooms"
            className="text-[#C1652A] font-semibold flex items-center gap-2 hover:gap-3 transition-all group"
          >
            View all rooms
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((room, i) => {
            const img = lodgeImages.rooms[room.slug];
            return (
              <motion.article
                key={room.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <CldImage
                    src={img.cover}
                    alt={room.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-4 right-4 bg-[#C1652A] text-white text-sm font-bold px-3 py-1 rounded-full">
                    K{room.pricePerNight}/night
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <h3 className="font-['Playfair_Display',Georgia,serif] text-xl font-bold text-[#2C2C2C] mb-2">
                    {room.name}
                  </h3>
                  <div className="flex items-center gap-4 text-[#2C2C2C]/50 text-sm mb-3">
                    <span className="flex items-center gap-1"><Users size={14} /> {room.maxGuests} guests</span>
                    <span className="flex items-center gap-1"><Maximize2 size={14} /> {room.sizeM2}m²</span>
                  </div>
                  <p className="text-[#2C2C2C]/60 text-sm leading-relaxed mb-4 line-clamp-2">
                    {room.description}
                  </p>
                  <Link
                    href={`/rooms/${room.slug}`}
                    className="inline-flex items-center gap-2 text-[#C1652A] font-semibold text-sm hover:gap-3 transition-all"
                  >
                    View Room <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
