import type { Metadata } from "next";
import RoomsPageClient from "./RoomsPageClient";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Browse all 8 rooms and suites at Golden Age Lodge — from the Standard Classic to the Romance Canopy Room and Executive Suite.",
};

export default function RoomsPage() {
  return <RoomsPageClient />;
}
