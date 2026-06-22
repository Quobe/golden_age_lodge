import type { Metadata } from "next";
import GalleryPageClient from "./GalleryPageClient";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse the Golden Age Lodge photo gallery — rooms, lounge, garden, dining, conference, and bar.",
};

export default function GalleryPage() {
  return <GalleryPageClient />;
}
