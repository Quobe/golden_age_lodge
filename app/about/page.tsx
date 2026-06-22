import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn the story behind Golden Age Lodge — a warm African boutique guesthouse guided by the philosophy that life is an echo.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
