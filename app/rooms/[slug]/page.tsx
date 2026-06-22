import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RoomDetailClient from "./RoomDetailClient";
import { roomsData } from "@/lib/rooms-data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return roomsData.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = roomsData.find((r) => r.slug === slug);
  if (!room) return {};
  return {
    title: room.name,
    description: room.description,
  };
}

export default async function RoomDetailPage({ params }: Props) {
  const { slug } = await params;
  const room = roomsData.find((r) => r.slug === slug);
  if (!room) notFound();
  return <RoomDetailClient room={room} />;
}
