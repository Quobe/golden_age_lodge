export interface RoomData {
  slug: string;
  name: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  sizeM2: number;
  featured: boolean;
  amenities: string[];
}

export const roomsData: RoomData[] = [
  {
    slug: "standard-classic",
    name: "Standard Classic Room",
    description:
      "A well-appointed room featuring a plush double bed with our signature rust-velvet channeled headboard, crisp white linen, a personal mini-fridge, and contemporary geometric wall art. The perfect balance of comfort and value.",
    pricePerNight: 150,
    maxGuests: 2,
    sizeM2: 18,
    featured: false,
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
    amenities: ["Two single beds", "Wood floors", "Full-length mirror", "Storage drawers", "Free Wi-Fi", "En-suite bathroom", "Daily housekeeping"],
  },
  {
    slug: "classic-seating",
    name: "Classic Room with Seating",
    description:
      "All the comforts of our Classic Room plus a refined in-room seating area — two mahogany barrel chairs around a round table. Perfect for a working breakfast, morning coffee, or a quiet evening in. Includes personal mini-fridge.",
    pricePerNight: 190,
    maxGuests: 2,
    sizeM2: 24,
    featured: false,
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
    amenities: ["Double bed", "Blackout curtains", "Wood floors", "En-suite bathroom", "Free Wi-Fi", "Daily housekeeping"],
  },
];
