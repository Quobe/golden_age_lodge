import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";
import { resolve } from "path";

config({ path: resolve(__dirname, "../.env.local") });

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const rooms = [
  {
    slug: "standard-classic",
    name: "Standard Classic Room",
    description:
      "A well-appointed room featuring a plush double bed with our signature rust-velvet channeled headboard, crisp white linen, a personal mini-fridge, and contemporary geometric wall art. The perfect balance of comfort and value.",
    pricePerNight: 150,
    maxGuests: 2,
    sizeM2: 18,
    featured: false,
    images: [
      "lodge/rooms/standard-classic/1",
      "lodge/rooms/standard-classic/2",
      "lodge/rooms/standard-classic/3",
      "lodge/rooms/standard-classic/4",
    ],
    amenities: ["Double bed", "Mini fridge", "Free Wi-Fi", "En-suite bathroom", "Daily housekeeping"],
  },
  {
    slug: "premium-double",
    name: "Premium Double Room",
    description:
      "Step into understated elegance. The Premium Double features a grand velvet headboard, luxury white bedding with decorative throw pillows, air conditioning, a full wardrobe, and a private en-suite with warm lighting.",
    pricePerNight: 200,
    maxGuests: 2,
    sizeM2: 22,
    featured: true,
    images: ["lodge/rooms/premium-double/1", "lodge/rooms/premium-double/2"],
    amenities: ["King bed", "Air conditioning", "Wardrobe", "En-suite bathroom", "Mini fridge", "Free Wi-Fi", "Daily housekeeping"],
  },
  {
    slug: "executive-suite",
    name: "Executive Suite",
    description:
      "Our Executive Suite offers a commanding double bed, a full mahogany wardrobe with mirrored sliding doors, a private en-suite bathroom, and a separate sitting area. Ideal for business guests and longer stays.",
    pricePerNight: 280,
    maxGuests: 2,
    sizeM2: 30,
    featured: true,
    images: [
      "lodge/rooms/executive-suite/1",
      "lodge/rooms/executive-suite/2",
      "lodge/rooms/executive-suite/3",
    ],
    amenities: ["King bed", "En-suite bathroom", "Full wardrobe", "Air conditioning", "In-room seating", "Mini fridge", "Free Wi-Fi", "Daily housekeeping"],
  },
  {
    slug: "romance-canopy",
    name: "Romance Canopy Room",
    description:
      "Designed for those celebrating love. The Romance Room is draped in a soft pink mosquito canopy, dressed in pure white linen with a vibrant accent runner, and warmed by soft bedside lighting that sets the mood the moment you walk in.",
    pricePerNight: 250,
    maxGuests: 2,
    sizeM2: 22,
    featured: true,
    images: ["lodge/rooms/romance-canopy/1"],
    amenities: ["Double bed", "Canopy net", "Mini fridge", "En-suite bathroom", "Mood lighting", "Free Wi-Fi", "Daily housekeeping"],
  },
  {
    slug: "lavender-suite",
    name: "Lavender Suite",
    description:
      "A serene retreat dressed in soft grey and delicate lavender. The channeled headboard, gossamer canopy netting, and a rich red accent runner create a space designed purely for rest and quiet romance.",
    pricePerNight: 260,
    maxGuests: 2,
    sizeM2: 24,
    featured: false,
    images: ["lodge/rooms/lavender-suite/1"],
    amenities: ["King bed", "Canopy net", "En-suite bathroom", "Air conditioning", "Mini fridge", "Free Wi-Fi", "Daily housekeeping"],
  },
  {
    slug: "twin-room",
    name: "Twin Room",
    description:
      "Spacious and practical, the Twin Room has two comfortable single beds, warm wood-effect flooring, a full-length mirror, and ample storage — ideal for friends, colleagues, or families travelling together.",
    pricePerNight: 180,
    maxGuests: 2,
    sizeM2: 22,
    featured: false,
    images: ["lodge/rooms/twin/1"],
    amenities: ["Two single beds", "Wood floors", "Full-length mirror", "Storage drawers", "Free Wi-Fi", "En-suite bathroom", "Daily housekeeping"],
  },
  {
    slug: "classic-seating",
    name: "Classic Room with Seating",
    description:
      "All the comforts of our Classic Room plus a refined in-room seating area — two mahogany barrel chairs around a round table. Perfect for a working breakfast, morning coffee, or a quiet evening in.",
    pricePerNight: 190,
    maxGuests: 2,
    sizeM2: 24,
    featured: false,
    images: ["lodge/rooms/classic-seating/1"],
    amenities: ["Double bed", "In-room dining table", "Two chairs", "Mini fridge", "Free Wi-Fi", "En-suite bathroom", "Daily housekeeping"],
  },
  {
    slug: "standard-b",
    name: "Deluxe Dark Room",
    description:
      "Bold and atmospheric, the Deluxe Dark Room features a striking black upholstered headboard, dark blackout curtains, and warm wood floors. A dramatic space for guests who appreciate a more contemporary, moody aesthetic.",
    pricePerNight: 170,
    maxGuests: 2,
    sizeM2: 20,
    featured: false,
    images: ["lodge/rooms/standard-b/1"],
    amenities: ["Double bed", "Blackout curtains", "Wood floors", "En-suite bathroom", "Free Wi-Fi", "Daily housekeeping"],
  },
];

async function main() {
  console.log("Seeding rooms...");
  for (const room of rooms) {
    await prisma.room.upsert({
      where: { slug: room.slug },
      update: room,
      create: room,
    });
  }
  console.log(`Seeded ${rooms.length} rooms.`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
