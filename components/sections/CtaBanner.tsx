"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="py-20 bg-[#C1652A]">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-5xl font-bold text-white mb-4">
            Your home away from home
          </h2>
          <p className="text-white/80 text-lg mb-10 leading-relaxed">
            Whether you&apos;re here for a night, a week, or a special occasion — we&apos;re
            ready to make it unforgettable. Golden Age Lodge: A home for golden ages.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-[#C1652A] font-bold px-10 py-4 rounded-full text-lg hover:bg-[#F5EFE0] transition-colors"
          >
            Book Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
