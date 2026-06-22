import { LODGE_QUOTE } from "@/lib/cloudinary";

export default function QuoteStrip() {
  return (
    <section className="bg-[#C1652A] py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-white/30 font-['Playfair_Display',Georgia,serif] text-6xl leading-none mb-4">&ldquo;</p>
        <blockquote className="text-white font-['Playfair_Display',Georgia,serif] text-lg md:text-xl italic leading-relaxed">
          {LODGE_QUOTE}
        </blockquote>
        <p className="text-white/30 font-['Playfair_Display',Georgia,serif] text-6xl leading-none mt-4">&rdquo;</p>
      </div>
    </section>
  );
}
