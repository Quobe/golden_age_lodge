"use client";

import { motion } from "framer-motion";
import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { Wine, Sofa, Utensils, Tv, ArrowRight } from "lucide-react";
import { lodgeImages } from "@/lib/cloudinary";

const items = [
  {
    icon: Wine,
    title: "Bar & Lounge",
    description: "Our exposed-brick bar and wicker lounge are the social heart of the lodge.",
    image: lodgeImages.facilities.bar,
  },
  {
    icon: Utensils,
    title: "Garden Dining",
    description: "Breakfast and sundowners on a lush green lawn under open skies.",
    image: lodgeImages.facilities.garden,
  },
  {
    icon: Sofa,
    title: "Conference Room",
    description: "Fully equipped meetings for up to 20 guests with AV setup.",
    image: lodgeImages.facilities.conference,
  },
  {
    icon: Tv,
    title: "Entertainment",
    description: "Outdoor flat-screen TV in the covered lounge for live sports and movies.",
    image: lodgeImages.facilities.entertainment,
  },
];

export default function FacilitiesPreview() {
  return (
    <section className="py-20 bg-[#E8DDD0]">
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
              Our Facilities
            </h2>
            <p className="text-[#2C2C2C]/60 text-lg">Every space designed for your comfort.</p>
          </div>
          <Link
            href="/facilities"
            className="text-[#C1652A] font-semibold flex items-center gap-2 hover:gap-3 transition-all group"
          >
            All facilities <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map(({ icon: Icon, title, description, image }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <CldImage
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>
              <div className="p-5">
                <div className="w-10 h-10 bg-[#C1652A]/10 rounded-full flex items-center justify-center mb-3">
                  <Icon size={20} className="text-[#C1652A]" />
                </div>
                <h3 className="font-['Playfair_Display',Georgia,serif] font-bold text-[#2C2C2C] text-lg mb-1">{title}</h3>
                <p className="text-[#2C2C2C]/60 text-sm leading-relaxed">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
