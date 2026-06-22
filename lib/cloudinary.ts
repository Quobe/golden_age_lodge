export const lodgeImages = {
  hero: { src: "lodge/hero", alt: "Golden Age Lodge exterior" },
  about: { src: "lodge/about", alt: "Golden Age Lodge owner" },
  aboutBrand: { src: "lodge/about-brand", alt: "Golden Age Lodge — A home for golden ages" },

  rooms: {
    "standard-classic": {
      cover: "lodge/rooms/standard-classic/1",
      images: [
        "lodge/rooms/standard-classic/1",
        "lodge/rooms/standard-classic/2",
        "lodge/rooms/standard-classic/3",
        "lodge/rooms/standard-classic/4",
      ],
    },
    "premium-double": {
      cover: "lodge/rooms/premium-double/1",
      images: ["lodge/rooms/premium-double/1", "lodge/rooms/premium-double/2"],
    },
    "executive-suite": {
      cover: "lodge/rooms/executive-suite/1",
      images: [
        "lodge/rooms/executive-suite/1",
        "lodge/rooms/executive-suite/2",
        "lodge/rooms/executive-suite/3",
      ],
    },
    "romance-canopy": {
      cover: "lodge/rooms/romance-canopy/1",
      images: ["lodge/rooms/romance-canopy/1"],
    },
    "lavender-suite": {
      cover: "lodge/rooms/lavender-suite/1",
      images: ["lodge/rooms/lavender-suite/1"],
    },
    "twin-room": {
      cover: "lodge/rooms/twin/1",
      images: ["lodge/rooms/twin/1"],
    },
    "classic-seating": {
      cover: "lodge/rooms/classic-seating/1",
      images: ["lodge/rooms/classic-seating/1"],
    },
    "standard-b": {
      cover: "lodge/rooms/standard-b/1",
      images: ["lodge/rooms/standard-b/1"],
    },
  } as Record<string, { cover: string; images: string[] }>,

  facilities: {
    bar: { src: "lodge/facilities/bar", alt: "Lodge bar" },
    lounge: { src: "lodge/facilities/lounge", alt: "Outdoor wicker lounge" },
    lounge2: { src: "lodge/facilities/lounge-2", alt: "Outdoor wicker lounge" },
    coveredLounge: { src: "lodge/facilities/covered-lounge", alt: "Covered outdoor lounge" },
    coveredLounge2: { src: "lodge/facilities/covered-lounge-2", alt: "Covered outdoor lounge" },
    coveredLounge3: { src: "lodge/facilities/covered-lounge-3", alt: "Covered outdoor lounge" },
    coveredLoungeBench: { src: "lodge/facilities/covered-lounge-bench", alt: "Covered lounge with bench" },
    patioSeating: { src: "lodge/facilities/patio-seating", alt: "Patio seating area" },
    cafe: { src: "lodge/facilities/cafe", alt: "Outdoor café" },
    dining: { src: "lodge/facilities/dining", alt: "Indoor dining room" },
    conference: { src: "lodge/facilities/conference", alt: "Conference room" },
    conference2: { src: "lodge/facilities/conference-2", alt: "Conference room" },
    entertainment: { src: "lodge/facilities/entertainment", alt: "Outdoor TV area" },
    garden: { src: "lodge/facilities/garden", alt: "Garden dining" },
    garden2: { src: "lodge/facilities/garden-2", alt: "Garden dining" },
    garden3: { src: "lodge/facilities/garden-3", alt: "Garden view" },
    garden4: { src: "lodge/facilities/garden-4", alt: "Garden aerial view" },
  },

  gallery: [
    { src: "lodge/gallery/1", cat: "rooms", alt: "Premium Double Room" },
    { src: "lodge/gallery/2", cat: "rooms", alt: "Romance Canopy Room" },
    { src: "lodge/gallery/3", cat: "rooms", alt: "Lavender Suite" },
    { src: "lodge/gallery/4", cat: "lounge", alt: "Covered outdoor lounge" },
    { src: "lodge/gallery/5", cat: "lounge", alt: "Outdoor wicker lounge" },
    { src: "lodge/gallery/6", cat: "garden", alt: "Garden and lodge exterior" },
    { src: "lodge/gallery/7", cat: "dining", alt: "Indoor dining room" },
    { src: "lodge/gallery/8", cat: "conference", alt: "Conference room" },
    { src: "lodge/gallery/9", cat: "bar", alt: "Lodge bar" },
  ],
};

export const LODGE_QUOTE =
  "Life is an echo. What you send out, comes back. What you sow, you reap. What you give, you get. What you see in others, exists in you. Do not judge, so you will not be judged. Radiate and give love and love will come back to you. A mistake that makes you humble is better than an achievement that makes you arrogant.";
