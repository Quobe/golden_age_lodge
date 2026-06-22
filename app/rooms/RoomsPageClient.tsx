"use client";

import { motion } from "framer-motion";
import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { Users, Maximize2, ArrowRight } from "lucide-react";
import { lodgeImages } from "@/lib/cloudinary";
import { roomsData } from "@/lib/rooms-data";

export default function RoomsPageClient() {
  return (
    <>
      {/* Page hero */}
      <section className="relative h-64 md:h-80 flex items-center justify-center mt-16">
        <div className="absolute inset-0">
          <CldImage
            src="lodge/rooms/premium-double/1"
            alt="Rooms at Golden Age Lodge"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative text-center text-white">
          <p className="uppercase tracking-widest text-[#C9A84C] text-xs font-medium mb-3">Stay With Us</p>
          <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-6xl font-bold">
            Rooms & Suites
          </h1>
        </div>
      </section>

      {/* Room grid */}
      <section className="py-20 bg-[#F5EFE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {roomsData.map((room, i) => {
              const img = lodgeImages.rooms[room.slug];
              return (
                <motion.article
                  key={room.slug}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-52 overflow-hidden">
                    <CldImage
                      src={img.cover}
                      alt={room.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute top-3 right-3 bg-[#C1652A] text-white text-xs font-bold px-3 py-1 rounded-full">
                      K{room.pricePerNight}/night
                    </div>
                  </div>
                  <div className="p-5">
                    <h2 className="font-['Playfair_Display',Georgia,serif] text-lg font-bold text-[#2C2C2C] mb-2">
                      {room.name}
                    </h2>
                    <div className="flex items-center gap-3 text-[#2C2C2C]/50 text-xs mb-3">
                      <span className="flex items-center gap-1"><Users size={12} /> {room.maxGuests} guests</span>
                      <span className="flex items-center gap-1"><Maximize2 size={12} /> {room.sizeM2}m²</span>
                    </div>
                    <ul className="flex flex-wrap gap-1 mb-4">
                      {room.amenities.slice(0, 3).map((a) => (
                        <li key={a} className="text-xs bg-[#E8DDD0] text-[#2C2C2C]/70 px-2 py-0.5 rounded-full">
                          {a}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/rooms/${room.slug}`}
                      className="inline-flex items-center gap-1 text-[#C1652A] text-sm font-semibold hover:gap-2 transition-all"
                    >
                      View Room <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
