"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Chanda M.",
    role: "Business Traveller",
    quote: "The Executive Suite was exactly what I needed. Clean, comfortable, and the staff made me feel right at home. I'll definitely be back.",
    stars: 5,
  },
  {
    name: "Sarah & James",
    role: "Couple",
    quote: "We stayed in the Romance Canopy Room for our anniversary. It was absolutely magical — the canopy, the warm lighting, the garden… perfect.",
    stars: 5,
  },
  {
    name: "Mulenga K.",
    role: "Conference Guest",
    quote: "The conference facilities were top-notch and the covered lounge was great for networking after sessions. Highly recommend for corporate events.",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#2C2C2C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Guests Say
          </h2>
          <p className="text-white/50 text-lg">Real stories from people who stayed with us.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(({ name, role, quote, stars }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/5 rounded-2xl p-8 border border-white/10"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: stars }).map((_, j) => (
                  <Star key={j} size={16} className="text-[#C9A84C] fill-[#C9A84C]" />
                ))}
              </div>
              <p className="text-white/80 italic leading-relaxed mb-6">&ldquo;{quote}&rdquo;</p>
              <div>
                <p className="text-white font-semibold">{name}</p>
                <p className="text-white/40 text-sm">{role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
