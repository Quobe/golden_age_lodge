import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#2C2C2C] text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-['Playfair_Display',Georgia,serif] text-xl font-bold mb-2">
            <span className="text-white">Golden Age</span>
            <span className="text-[#C9A84C]"> Lodge</span>
          </h3>
          <p className="text-sm text-white/60 italic mb-4">A home for golden ages</p>
          <p className="text-sm leading-relaxed">
            A warm African boutique lodge where every guest is treated like family.
            Your home away from home.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4 uppercase tracking-widest text-xs">Quick Links</h4>
          <ul className="space-y-2">
            {[
              { href: "/rooms", label: "Rooms & Suites" },
              { href: "/facilities", label: "Facilities" },
              { href: "/gallery", label: "Gallery" },
              { href: "/about", label: "About Us" },
              { href: "/contact", label: "Contact & Booking" },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-sm hover:text-[#C9A84C] transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4 uppercase tracking-widest text-xs">Get in Touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 text-[#C9A84C] shrink-0" />
              <span>Zambia</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-[#C9A84C] shrink-0" />
              <a href="tel:+260" className="hover:text-[#C9A84C] transition-colors">
                Call Us
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-[#C9A84C] shrink-0" />
              <a href="mailto:info@goldenage.lodge" className="hover:text-[#C9A84C] transition-colors">
                info@goldenage.lodge
              </a>
            </li>
          </ul>
          <div className="flex gap-4 mt-5">
            <a
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C1652A] transition-colors text-white text-xs font-bold"
            >
              f
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C1652A] transition-colors text-white text-xs font-bold"
            >
              ig
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Golden Age Lodge. All rights reserved.
      </div>
    </footer>
  );
}
