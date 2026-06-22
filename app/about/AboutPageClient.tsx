"use client";

import { motion } from "framer-motion";
import { CldImage } from "next-cloudinary";
import { Heart, Star, DollarSign, Users } from "lucide-react";
import { lodgeImages, LODGE_QUOTE } from "@/lib/cloudinary";

const values = [
  { icon: Heart, title: "Warmth", text: "Every guest is welcomed like family, from check-in to check-out." },
  { icon: Star, title: "Comfort", text: "Quality bedding, en-suite bathrooms, and thoughtful touches in every room." },
  { icon: DollarSign, title: "Great Value", text: "Premium boutique hospitality at honest, fair prices." },
  { icon: Users, title: "Community", text: "Shared spaces designed to bring people together." },
];

export default function AboutPageClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-center justify-center mt-16">
        <div className="absolute inset-0">
          <CldImage
            src={lodgeImages.about.src}
            alt={lodgeImages.about.alt}
            fill
            className="object-cover object-top"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative text-center text-white">
          <p className="uppercase tracking-widest text-[#C9A84C] text-xs font-medium mb-3">Our Story</p>
          <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-6xl font-bold">About Us</h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-[#F5EFE0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <CldImage
                  src={lodgeImages.about.src}
                  alt={lodgeImages.about.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-['Playfair_Display',Georgia,serif] text-4xl font-bold text-[#2C2C2C] mb-6">
                A Home for Golden Ages
              </h2>
              <p className="text-[#2C2C2C]/70 leading-relaxed text-lg mb-5">
                Golden Age Lodge was born from a simple but powerful belief: that every guest deserves to feel at home,
                wherever they are. Nestled in the heart of Zambia, our boutique guesthouse blends genuine African
                warmth with the comforts of a well-run hotel.
              </p>
              <p className="text-[#2C2C2C]/70 leading-relaxed text-lg">
                We named it &ldquo;Golden Age&rdquo; because we believe the best moments in life are shared — over
                a meal in the garden, a drink at the bar, a sunrise on the patio. Our mission is to create those
                golden moments for every person who walks through our doors.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote wall */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <CldImage
            src={lodgeImages.aboutBrand.src}
            alt={lodgeImages.aboutBrand.alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#2C2C2C]/80" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <p className="text-white/30 font-['Playfair_Display',Georgia,serif] text-7xl leading-none mb-4">&ldquo;</p>
          <blockquote className="text-white font-['Playfair_Display',Georgia,serif] text-xl md:text-2xl italic leading-relaxed">
            {LODGE_QUOTE}
          </blockquote>
          <p className="text-white/30 font-['Playfair_Display',Georgia,serif] text-7xl leading-none mt-4">&rdquo;</p>
          <p className="text-[#C9A84C] mt-6 font-medium tracking-widest uppercase text-sm">— Golden Age Lodge</p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#F5EFE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-['Playfair_Display',Georgia,serif] text-4xl font-bold text-[#2C2C2C]">
              What We Stand For
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center shadow-sm"
              >
                <div className="w-14 h-14 bg-[#C1652A]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon size={26} className="text-[#C1652A]" />
                </div>
                <h3 className="font-['Playfair_Display',Georgia,serif] text-xl font-bold text-[#2C2C2C] mb-2">{title}</h3>
                <p className="text-[#2C2C2C]/60 text-sm leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
