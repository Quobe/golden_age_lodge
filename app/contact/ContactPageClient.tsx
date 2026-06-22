"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, CheckCircle } from "lucide-react";
import { roomsData } from "@/lib/rooms-data";

const bookingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  checkIn: z.string().min(1, "Please select a check-in date"),
  checkOut: z.string().min(1, "Please select a check-out date"),
  guests: z.number().min(1).max(4),
  roomPreference: z.string().optional(),
  specialRequests: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const roomOptions = [
  ...roomsData.map((r) => r.name),
  "Conference Room",
  "No preference",
];

export default function ContactPageClient() {
  const searchParams = useSearchParams();
  const preselectedRoom = searchParams.get("room") ?? "";
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { guests: 1 },
  });

  useEffect(() => {
    if (preselectedRoom) setValue("roomPreference", preselectedRoom);
  }, [preselectedRoom, setValue]);

  const onSubmit = async (data: BookingFormData) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-[#2C2C2C] pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <p className="uppercase tracking-widest text-[#C9A84C] text-xs font-medium mb-3">Reach Out</p>
          <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-6xl font-bold">
            Contact & Booking
          </h1>
        </div>
      </section>

      {/* Main */}
      <section className="py-20 bg-[#F5EFE0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {submitted ? (
                <div className="text-center py-20">
                  <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
                  <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl font-bold text-[#2C2C2C] mb-3">
                    Thank you!
                  </h2>
                  <p className="text-[#2C2C2C]/60 text-lg">
                    Your booking enquiry has been received. We&apos;ll be in touch soon.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl font-bold text-[#2C2C2C] mb-8">
                    Make a Booking Enquiry
                  </h2>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">Full Name *</label>
                        <input
                          {...register("name")}
                          className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#C1652A]"
                          placeholder="Your name"
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">Email *</label>
                        <input
                          {...register("email")}
                          type="email"
                          className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#C1652A]"
                          placeholder="you@email.com"
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">Phone</label>
                      <input
                        {...register("phone")}
                        type="tel"
                        className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#C1652A]"
                        placeholder="+260 ..."
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">Check-in *</label>
                        <input
                          {...register("checkIn")}
                          type="date"
                          className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#C1652A]"
                        />
                        {errors.checkIn && <p className="text-red-500 text-xs mt-1">{errors.checkIn.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">Check-out *</label>
                        <input
                          {...register("checkOut")}
                          type="date"
                          className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#C1652A]"
                        />
                        {errors.checkOut && <p className="text-red-500 text-xs mt-1">{errors.checkOut.message}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">Guests *</label>
                        <input
                          {...register("guests")}
                          type="number"
                          min={1}
                          max={4}
                          className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#C1652A]"
                        />
                        {errors.guests && <p className="text-red-500 text-xs mt-1">{errors.guests.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">Room Preference</label>
                        <select
                          {...register("roomPreference")}
                          className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#C1652A]"
                        >
                          <option value="">Select a room...</option>
                          {roomOptions.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#2C2C2C] mb-1.5">Special Requests</label>
                      <textarea
                        {...register("specialRequests")}
                        rows={4}
                        className="w-full border border-[#E8DDD0] rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#C1652A] resize-none"
                        placeholder="Any special requests or questions..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-[#C1652A] hover:bg-[#a3531f] disabled:opacity-60 text-white font-bold py-4 rounded-full text-lg transition-colors"
                    >
                      {submitting ? "Sending..." : "Submit Enquiry"}
                    </button>
                  </form>
                </>
              )}
            </motion.div>

            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl font-bold text-[#2C2C2C] mb-6">
                  Get in Touch
                </h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#C1652A]/10 rounded-full flex items-center justify-center shrink-0">
                      <MapPin size={18} className="text-[#C1652A]" />
                    </div>
                    <div>
                      <p className="font-medium text-[#2C2C2C]">Location</p>
                      <p className="text-[#2C2C2C]/60 text-sm">Zambia</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#C1652A]/10 rounded-full flex items-center justify-center shrink-0">
                      <Phone size={18} className="text-[#C1652A]" />
                    </div>
                    <div>
                      <p className="font-medium text-[#2C2C2C]">Phone</p>
                      <a href="tel:+260" className="text-[#C1652A] text-sm hover:underline">
                        +260 ...
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#C1652A]/10 rounded-full flex items-center justify-center shrink-0">
                      <Mail size={18} className="text-[#C1652A]" />
                    </div>
                    <div>
                      <p className="font-medium text-[#2C2C2C]">Email</p>
                      <a href="mailto:info@goldenage.lodge" className="text-[#C1652A] text-sm hover:underline">
                        info@goldenage.lodge
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden h-72 bg-[#E8DDD0] flex items-center justify-center text-[#2C2C2C]/30">
                <p className="text-sm">Map coming soon</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
