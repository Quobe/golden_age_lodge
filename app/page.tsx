import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import QuoteStrip from "@/components/sections/QuoteStrip";
import WhySection from "@/components/sections/WhySection";
import FeaturedRooms from "@/components/sections/FeaturedRooms";
import FacilitiesPreview from "@/components/sections/FacilitiesPreview";
import Testimonials from "@/components/sections/Testimonials";
import GalleryStrip from "@/components/sections/GalleryStrip";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Golden Age Lodge — A Home for Golden Ages",
  description:
    "Welcome to Golden Age Lodge, a warm African boutique guesthouse. Comfortable rooms, garden dining, bar, and conference facilities.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuoteStrip />
      <WhySection />
      <FeaturedRooms />
      <FacilitiesPreview />
      <Testimonials />
      <GalleryStrip />
      <CtaBanner />
    </>
  );
}
