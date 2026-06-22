"use client";

import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <CldImage
          src="lodge/hero"
          alt="Golden Age Lodge exterior"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="uppercase tracking-[0.3em] text-[#C9A84C] text-sm font-medium mb-4"
        >
          Welcome to
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-['Playfair_Display',Georgia,serif] text-5xl md:text-7xl font-bold leading-tight mb-4"
        >
          Golden Age Lodge
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl italic font-['Playfair_Display',Georgia,serif] text-white/90 mb-10"
        >
          A home for golden ages
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contact"
            className="bg-[#C1652A] hover:bg-[#a3531f] text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors min-w-[180px]"
          >
            Book a Stay
          </Link>
          <Link
            href="/rooms"
            className="border-2 border-white text-white hover:bg-white hover:text-[#2C2C2C] font-semibold px-8 py-4 rounded-full text-lg transition-colors min-w-[180px]"
          >
            Explore Rooms
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1, duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
