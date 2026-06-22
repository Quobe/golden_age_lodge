"use client";

import { motion } from "framer-motion";
import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { lodgeImages } from "@/lib/cloudinary";

const facilities = [
  {
    title: "Bar",
    description:
      "Our exposed-brick bar with a hardwood counter and matching bar stools is the heart of the lodge. Whether you're winding down with a cold drink or catching up with friends, the bar is always open and always welcoming.",
    image: lodgeImages.facilities.bar,
    cta: null,
  },
  {
    title: "Outdoor Wicker Lounge",
    description:
      "Sink into our premium grey rattan modular sofa set, set on hexagonal paving under open skies. The perfect place for evening drinks, morning coffee, or simply doing nothing at all.",
    image: lodgeImages.facilities.lounge,
    cta: null,
  },
  {
    title: "Covered Bar Lounge",
    description:
      "Our fully covered open-air social hub is the lodge's main gathering space — wicker seating, colorful cushions, hanging Edison bulb lights, an outdoor flat-screen TV, and the lodge's own quote wall to inspire every guest.",
    image: lodgeImages.facilities.coveredLounge,
    cta: null,
  },
  {
    title: "Garden Dining",
    description:
      "Breakfast or sundowners on a lush green lawn under a large shade umbrella. Glass-top tables, wrought-iron chairs, and the sound of birdsong — dining doesn't get more refreshing.",
    image: lodgeImages.facilities.garden,
    cta: null,
  },
  {
    title: "Indoor Dining Room",
    description:
      "Our warm mahogany dining room seats up to eight guests for a proper sit-down breakfast or private dinner. Rich red wood furniture, natural light, and a homely atmosphere.",
    image: lodgeImages.facilities.dining,
    cta: null,
  },
  {
    title: "Outdoor Café",
    description:
      "Light bites and drinks served on our first-floor veranda café. Small round glass tables and rattan chairs — ideal for a quick coffee or a lazy afternoon read.",
    image: lodgeImages.facilities.cafe,
    cta: null,
  },
  {
    title: "Conference & Events Room",
    description:
      "A fully equipped meeting room accommodating up to 20 guests. Long conference tables, banquet seating, air conditioning, and AV-ready setup. Perfect for corporate retreats, workshops, and team training sessions.",
    image: lodgeImages.facilities.conference,
    cta: { label: "Enquire for Events", href: "/contact?type=conference" },
  },
  {
    title: "Outdoor Entertainment",
    description:
      "A large flat-screen TV mounted in our covered outdoor lounge — for live sports, movie nights, and shared viewing with fellow guests.",
    image: lodgeImages.facilities.entertainment,
    cta: null,
  },
];

export default function FacilitiesPageClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-center justify-center mt-16">
        <div className="absolute inset-0">
          <CldImage
            src="lodge/facilities/covered-lounge"
            alt="Golden Age Lodge facilities"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative text-center text-white">
          <p className="uppercase tracking-widest text-[#C9A84C] text-xs font-medium mb-3">Enjoy</p>
          <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-6xl font-bold">Our Facilities</h1>
        </div>
      </section>

      {/* Facilities list */}
      <section className="py-20 bg-[#F5EFE0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {facilities.map(({ title, description, image, cta }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
              style={{ direction: i % 2 === 1 ? "rtl" : "ltr" }}
            >
              <div style={{ direction: "ltr" }}>
                <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <CldImage
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
              <div style={{ direction: "ltr" }}>
                <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl font-bold text-[#2C2C2C] mb-5">
                  {title}
                </h2>
                <p className="text-[#2C2C2C]/70 leading-relaxed text-lg mb-6">{description}</p>
                {cta && (
                  <Link
                    href={cta.href}
                    className="inline-block bg-[#C1652A] hover:bg-[#a3531f] text-white font-semibold px-8 py-3 rounded-full transition-colors"
                  >
                    {cta.label}
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
