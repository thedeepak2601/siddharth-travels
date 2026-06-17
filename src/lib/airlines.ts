export type AirlineSlug =
  | "indigo"
  | "air-india"
  | "air-india-express"
  | "akasa-air"
  | "alliance-air"
  | "spicejet";

export type AirlineRoute = {
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  date: string;
  price: number;
};

export type AirlineInfo = {
  slug: AirlineSlug;
  name: string;
  code: string;
  contact: string;
  office: string;
  website: string;
  brand: string;
  accent: string;
  logoText: string;
  description: string;
  routes: AirlineRoute[];
};

export const airlines: AirlineInfo[] = [
  {
    slug: "indigo",
    name: "IndiGo",
    code: "6E",
    contact: "0124-6173838",
    office: "IndiGo Level 1, Tower C, Global Business Park, Mehrauli-Gurgaon Road, Gurgaon - 122002, Haryana, India.",
    website: "goindigo.in",
    brand: "#10269b",
    accent: "#4054b2",
    logoText: "IndiGo",
    description:
      "Book IndiGo domestic and international flights on Siddharth Travels. Get latest IndiGo Airline flight routes and schedule with instant refunds on select assured fares.",
    routes: [
      { from: "Guwahati", to: "Agartala", departure: "11:15", arrival: "12:30", duration: "1h 15m", date: "19 Jun 2026", price: 1999 },
      { from: "Bengaluru", to: "Salem", departure: "10:50", arrival: "11:55", duration: "1h 5m", date: "23 Aug 2026", price: 2000 },
      { from: "Salem", to: "Bengaluru", departure: "12:15", arrival: "13:05", duration: "50m", date: "13 Sep 2026", price: 2000 },
      { from: "Kochi", to: "Calicut", departure: "13:40", arrival: "14:25", duration: "45m", date: "01 Jul 2026", price: 2133 },
    ],
  },
  {
    slug: "air-india",
    name: "Air India",
    code: "AI",
    contact: "0124-2641407",
    office: "Air India Building, Nariman Point, Mumbai - 400021, Maharashtra, India.",
    website: "airindia.com",
    brand: "#d71920",
    accent: "#f97316",
    logoText: "AI",
    description:
      "Book Air India flights across domestic and international routes with flexible fares, baggage options, and customer support from Siddharth Travels.",
    routes: [
      { from: "Delhi", to: "Mumbai", departure: "07:10", arrival: "09:25", duration: "2h 15m", date: "18 Jun 2026", price: 2499 },
      { from: "Mumbai", to: "Bengaluru", departure: "12:35", arrival: "14:15", duration: "1h 40m", date: "22 Jun 2026", price: 2890 },
      { from: "Delhi", to: "Kolkata", departure: "15:20", arrival: "17:35", duration: "2h 15m", date: "04 Jul 2026", price: 3199 },
      { from: "Chennai", to: "Delhi", departure: "19:45", arrival: "22:35", duration: "2h 50m", date: "16 Jul 2026", price: 3499 },
    ],
  },
  {
    slug: "air-india-express",
    name: "Air India Express",
    code: "IX",
    contact: "044-40013001",
    office: "Air India Express, Airlines House, Gurugram - 122002, Haryana, India.",
    website: "airindiaexpress.com",
    brand: "#f36f21",
    accent: "#ef4444",
    logoText: "IX",
    description:
      "Find Air India Express fares for short-haul domestic and international travel with simple booking and clear fare details.",
    routes: [
      { from: "Kochi", to: "Bengaluru", departure: "08:05", arrival: "09:15", duration: "1h 10m", date: "20 Jun 2026", price: 2199 },
      { from: "Delhi", to: "Lucknow", departure: "11:30", arrival: "12:40", duration: "1h 10m", date: "25 Jun 2026", price: 1990 },
      { from: "Bengaluru", to: "Goa", departure: "16:10", arrival: "17:25", duration: "1h 15m", date: "02 Jul 2026", price: 2399 },
      { from: "Hyderabad", to: "Chennai", departure: "18:20", arrival: "19:35", duration: "1h 15m", date: "10 Jul 2026", price: 2100 },
    ],
  },
  {
    slug: "akasa-air",
    name: "Akasa Air",
    code: "QP",
    contact: "9606112131",
    office: "Akasa Air, Mumbai, Maharashtra, India.",
    website: "akasaair.com",
    brand: "#5b22d6",
    accent: "#f97316",
    logoText: "Akasa",
    description:
      "Compare Akasa Air fares on popular domestic routes and book quick, modern flight options with Siddharth Travels.",
    routes: [
      { from: "Mumbai", to: "Ahmedabad", departure: "06:45", arrival: "07:55", duration: "1h 10m", date: "17 Jun 2026", price: 1899 },
      { from: "Bengaluru", to: "Pune", departure: "09:40", arrival: "11:05", duration: "1h 25m", date: "29 Jun 2026", price: 2299 },
      { from: "Delhi", to: "Goa", departure: "13:25", arrival: "16:05", duration: "2h 40m", date: "06 Jul 2026", price: 3299 },
      { from: "Kolkata", to: "Bengaluru", departure: "20:10", arrival: "22:45", duration: "2h 35m", date: "14 Jul 2026", price: 3099 },
    ],
  },
  {
    slug: "alliance-air",
    name: "Alliance Air",
    code: "9I",
    contact: "011-25672222",
    office: "Alliance Air, IGI Airport, New Delhi - 110037, India.",
    website: "allianceair.in",
    brand: "#e5e7eb",
    accent: "#ef4444",
    logoText: "Alliance",
    description:
      "Book Alliance Air flights for regional connectivity across India with affordable fares and easy online booking.",
    routes: [
      { from: "Delhi", to: "Shimla", departure: "07:30", arrival: "08:40", duration: "1h 10m", date: "19 Jun 2026", price: 2750 },
      { from: "Guwahati", to: "Dibrugarh", departure: "10:20", arrival: "11:35", duration: "1h 15m", date: "27 Jun 2026", price: 2450 },
      { from: "Bhopal", to: "Indore", departure: "14:10", arrival: "15:00", duration: "50m", date: "08 Jul 2026", price: 1999 },
      { from: "Kochi", to: "Lakshadweep", departure: "12:05", arrival: "13:35", duration: "1h 30m", date: "21 Jul 2026", price: 3899 },
    ],
  },
  {
    slug: "spicejet",
    name: "SpiceJet",
    code: "SG",
    contact: "0124-7101600",
    office: "SpiceJet Ltd, 319 Udyog Vihar, Phase IV, Gurgaon - 122016, Haryana, India.",
    website: "spicejet.com",
    brand: "#c8102e",
    accent: "#facc15",
    logoText: "SpiceJet",
    description:
      "Search SpiceJet domestic flights, compare fares, and book low-cost routes with baggage and schedule details.",
    routes: [
      { from: "New Delhi", to: "Hyderabad", departure: "14:15", arrival: "17:04", duration: "2h 49m", date: "16 Jun 2026", price: 2715 },
      { from: "Mumbai", to: "Goa", departure: "08:55", arrival: "10:15", duration: "1h 20m", date: "26 Jun 2026", price: 2199 },
      { from: "Jaipur", to: "Delhi", departure: "18:45", arrival: "19:50", duration: "1h 5m", date: "09 Jul 2026", price: 1999 },
      { from: "Chennai", to: "Pune", departure: "21:05", arrival: "22:55", duration: "1h 50m", date: "18 Jul 2026", price: 2899 },
    ],
  },
];

export function getAirline(slug: string) {
  return airlines.find((airline) => airline.slug === slug);
}
