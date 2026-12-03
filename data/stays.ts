// Parking / dhaba rest-stops for drivers, shown as listings. Add more entries
// here as they come online. Rating and review counts are copied from Google
// Maps (as of Dec 2026) and do not update on their own.

export type StayAmenity =
  | "parking"
  | "dhaba"
  | "washroom"
  | "water"
  | "security"
  | "tea"
  | "wifi"
  | "shower";

export type Stay = {
  id: string;
  name: string;
  area: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  mapUrl: string;
  rating: number;
  reviews: number;
  premium?: boolean;
  tags: string[];
  amenities: StayAmenity[];
  /**
   * Photos shown as a gallery on the listing card (the map stays one tap
   * away). Put files in public/stays/<id>/ and list them here as
   * "/stays/<id>/<file>"; the first one is the cover. Landscape JPG/WebP,
   * ~1600px wide, under ~400 KB each. Leave unset and the card shows the map.
   * The current covers were saved from Google Maps; replace them with the
   * owners' own photos when we get them.
   */
  photos?: string[];
  /** Shown as "Photo: <credit>" on the gallery. Set it for any photo we did
      not get from the owner (e.g. "Google Maps"); leave unset for theirs. */
  photoCredit?: string;
};

export const stays: Stay[] = [
  {
    id: "taloja-truck-parking",
    name: "New Parking Truck 🚛 Taloja",
    area: "Taloja",
    city: "Navi Mumbai",
    address: "Taloja, Navi Mumbai, Maharashtra",
    lat: 19.068746,
    lng: 73.129317,
    mapUrl:
      "https://www.google.com/maps/place/New+parking+truck+%F0%9F%9A%9B+taloja+parking/@19.0686463,73.1290334,17.82z/data=!4m6!3m5!1s0x3be7eb007e7649bf:0xd5522c8cf812eae6!8m2!3d19.068746!4d73.129317!16s%2Fg%2F11wb5_v_sn",
    rating: 4.5,
    reviews: 8,
    premium: true,
    tags: ["Truck Friendly", "Overnight Parking", "Dhaba On-site"],
    amenities: ["parking", "dhaba", "washroom", "water", "security", "tea"],
    photos: ["/stays/taloja-truck-parking/cover.jpg"],
    photoCredit: "Google Maps",
  },
  {
    id: "avtar-dhaba-vasind",
    name: "Avtar Dhaba",
    area: "Vasind",
    city: "Thane",
    address: "Vasind, Kasane, Maharashtra 421601",
    lat: 19.3968261,
    lng: 73.2394148,
    mapUrl:
      "https://www.google.com/maps/place/Avtar+Dhaba,+Vasind,+Kasane,+Maharashtra+421601/data=!4m2!3m1!1s0x3be79b114312a9bf:0x9ed8f8c4523dc81f",
    rating: 4.1,
    reviews: 118,
    tags: ["Dhaba", "Mumbai–Nashik Highway"],
    amenities: ["dhaba"],
    photos: ["/stays/avtar-dhaba-vasind/cover.jpg"],
    photoCredit: "Google Maps",
  },
  {
    id: "rajdhani-dhaba-kukase",
    name: "Rajdhani Dhaba",
    area: "Kukase",
    city: "Thane",
    address:
      "Mumbai - Nashik Expy, near Shangrila Resort, Kukase, Borivali Tarf Sonale, Maharashtra 421302",
    lat: 19.3461569,
    lng: 73.1362197,
    mapUrl:
      "https://www.google.com/maps/place/Rajdhani+Dhaba,+Mumbai+-+Nashik+Expy,+near+Shangrila+Resort,+Kukase,+Borivali+Tarf+Sonale,+Maharashtra+421302/data=!4m2!3m1!1s0x3be799d35e0bf7ed:0xbda8e6e8017c0ed1",
    rating: 4.0,
    reviews: 3359,
    tags: ["Dhaba", "Mumbai–Nashik Highway"],
    amenities: ["dhaba"],
    photos: ["/stays/rajdhani-dhaba-kukase/cover.jpg"],
    photoCredit: "Google Maps",
  },
  {
    id: "walia-punjabi-dhaba-padgha",
    name: "Walia Punjabi Dhaba",
    area: "Padgha",
    city: "Thane",
    address: "Mumbai - Nashik Expy, N.H.3, Padgha, Dohole, Maharashtra 421101",
    lat: 19.3764834,
    lng: 73.2048792,
    mapUrl:
      "https://www.google.com/maps/place/96G3%2BHX4+Walia+Punjabi+Dhaba,+Mumbai+-+Nashik+Expy,+N.H.3,+Padgha,+Dohole,+Maharashtra+421101/data=!4m2!3m1!1s0x3be79a38a32bb507:0xd0c3afa414aa8a24",
    rating: 3.7,
    reviews: 312,
    tags: ["Dhaba", "Mumbai–Nashik Highway"],
    amenities: ["dhaba"],
    photos: ["/stays/walia-punjabi-dhaba-padgha/cover.jpg"],
    photoCredit: "Google Maps",
  },
];

export const AREAS = Array.from(new Set(stays.map((s) => s.area))).sort();
export const POPULAR_TAGS = Array.from(
  new Set(stays.flatMap((s) => s.tags)),
).sort();
