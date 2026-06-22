"use client";

import { motion } from "framer-motion";
import { Heart, Star, DollarSign, Users } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Warmth",
    description: "Every guest is welcomed like family. Our team ensures you feel at home from the moment you arrive.",
  },
  {
    icon: Star,
    title: "Comfort",
    description: "Beautifully appointed rooms with quality bedding, en-suite bathrooms, and thoughtful amenities.",
  },
  {
    icon: DollarSign,
    title: "Great Value",
    description: "Premium boutique hospitality at honest prices. You get more than you pay for — always.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Shared spaces designed for connection — our lounge, bar, and garden bring people together.",
  },
];

export default function WhySection() {
  return (
    <section className="py-20 bg-[#F5EFE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4">
            Why Golden Age Lodge?
          </h2>
          <p className="text-[#2C2C2C]/60 text-lg max-w-xl mx-auto">
            Feels like home, treated like royalty.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-[#C1652A]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <Icon size={28} className="text-[#C1652A]" />
              </div>
              <h3 className="font-['Playfair_Display',Georgia,serif] text-xl font-bold text-[#2C2C2C] mb-3">
                {title}
              </h3>
              <p className="text-[#2C2C2C]/60 text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
