import type { Metadata } from "next";
import { Suspense } from "react";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description:
    "Contact Golden Age Lodge to book a room, enquire about conference facilities, or ask any questions. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <Suspense>
      <ContactPageClient />
    </Suspense>
  );
}
