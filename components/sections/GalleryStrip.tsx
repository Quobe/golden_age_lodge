"use client";

import { motion } from "framer-motion";
import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { lodgeImages } from "@/lib/cloudinary";

export default function GalleryStrip() {
  const images = lodgeImages.gallery.slice(0, 6);

  return (
    <section className="py-20 bg-[#F5EFE0]">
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
              A Glimpse Inside
            </h2>
            <p className="text-[#2C2C2C]/60 text-lg">See what awaits you.</p>
          </div>
          <Link
            href="/gallery"
            className="text-[#C1652A] font-semibold flex items-center gap-2 hover:gap-3 transition-all group"
          >
            Full gallery <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map(({ src, alt }, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
              style={{ aspectRatio: i === 0 ? "16/9" : "4/3" }}
            >
              <CldImage
                src={src}
                alt={alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
