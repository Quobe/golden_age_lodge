import type { Metadata } from "next";
import FacilitiesPageClient from "./FacilitiesPageClient";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Explore Golden Age Lodge facilities: a bar, outdoor wicker lounge, covered bar lounge, garden dining, indoor dining, outdoor café, conference room, and entertainment area.",
};

export default function FacilitiesPage() {
  return <FacilitiesPageClient />;
}
