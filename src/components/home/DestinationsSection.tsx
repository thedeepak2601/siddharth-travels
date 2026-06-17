"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bus, ChevronDown, ChevronRight, ChevronLeft, Headphones, Plane, ShieldCheck, TrainFront, Zap } from "lucide-react";
import { airlines } from "@/lib/airlines";
import { AirlineLogo } from "@/components/ui/AirlineLogo";
import { cn } from "@/lib/utils";

// ── Hotel data per city ───────────────────────────────────────
const hotelData: Record<string, { name: string; area: string; rating: string; price: string; img: string }[]> = {
  "New Delhi": [
    { name: "Park Inn by Radisson", area: "Patparganj", rating: "8.4", price: "₹4,779", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=650&q=80" },
    { name: "Park Plaza Delhi CBD", area: "Shahdara", rating: "8.3", price: "₹4,575", img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=650&q=80" },
    { name: "Sarovar Portico Naraina", area: "Naraina", rating: "8.2", price: "₹5,361", img: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=650&q=80" },
    { name: "Bloomrooms @ Janpath", area: "Connaught Place", rating: "8.9", price: "₹5,890", img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=650&q=80" },
    { name: "The Leela Palace", area: "Chanakyapuri", rating: "9.2", price: "₹18,500", img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=650&q=80" },
  ],
  "Mumbai": [
    { name: "Taj Mahal Palace", area: "Colaba", rating: "9.4", price: "₹22,000", img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=650&q=80" },
    { name: "The Oberoi Mumbai", area: "Nariman Point", rating: "9.1", price: "₹16,500", img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=650&q=80" },
    { name: "Trident BKC", area: "Bandra Kurla Complex", rating: "8.7", price: "₹8,200", img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=650&q=80" },
    { name: "ITC Maratha", area: "Andheri East", rating: "8.8", price: "₹9,800", img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=650&q=80" },
    { name: "Novotel Juhu Beach", area: "Juhu", rating: "8.3", price: "₹6,500", img: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=650&q=80" },
  ],
  "Bengaluru": [
    { name: "The Leela Palace Bengaluru", area: "HAL Airport Road", rating: "9.3", price: "₹14,000", img: "https://images.unsplash.com/photo-1561501878-aabd62634533?auto=format&fit=crop&w=650&q=80" },
    { name: "ITC Gardenia", area: "Residency Road", rating: "9.0", price: "₹11,500", img: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?auto=format&fit=crop&w=650&q=80" },
    { name: "Taj West End", area: "Race Course Road", rating: "9.1", price: "₹13,200", img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=650&q=80" },
    { name: "Novotel Bengaluru", area: "Outer Ring Road", rating: "8.4", price: "₹5,800", img: "https://images.unsplash.com/photo-1576354302919-96748cb8299e?auto=format&fit=crop&w=650&q=80" },
    { name: "Lemon Tree Premier", area: "Ulsoor Road", rating: "8.1", price: "₹4,200", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=650&q=80" },
  ],
  "Hyderabad": [
    { name: "Taj Falaknuma Palace", area: "Engine Bowli", rating: "9.5", price: "₹28,000", img: "https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&w=650&q=80" },
    { name: "ITC Kohenur", area: "Kondapur", rating: "9.0", price: "₹10,500", img: "https://images.unsplash.com/photo-1519449556851-5720b33024e7?auto=format&fit=crop&w=650&q=80" },
    { name: "Novotel Hyderabad", area: "Hitech City", rating: "8.5", price: "₹6,200", img: "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&w=650&q=80" },
    { name: "Marriott Hyderabad", area: "Tank Bund Road", rating: "8.8", price: "₹8,700", img: "https://images.unsplash.com/photo-1551016043-b5a9b7e0e5e9?auto=format&fit=crop&w=650&q=80" },
    { name: "Radisson Blu Plaza", area: "Banjara Hills", rating: "8.3", price: "₹5,100", img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=650&q=80" },
  ],
  "Chennai": [
    { name: "ITC Grand Chola", area: "Mount Road", rating: "9.2", price: "₹15,000", img: "https://images.unsplash.com/photo-1587213811864-c02d5d3e3902?auto=format&fit=crop&w=650&q=80" },
    { name: "Taj Coromandel", area: "Nungambakkam", rating: "9.0", price: "₹12,500", img: "https://images.unsplash.com/photo-1600011689032-8b628b8a8747?auto=format&fit=crop&w=650&q=80" },
    { name: "Hyatt Regency Chennai", area: "Teynampet", rating: "8.7", price: "₹8,900", img: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=650&q=80" },
    { name: "Novotel Chennai OMR", area: "Perungudi", rating: "8.3", price: "₹5,400", img: "https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=650&q=80" },
    { name: "Lemon Tree Premier", area: "Ulsoor", rating: "8.0", price: "₹3,800", img: "https://images.unsplash.com/photo-1615460549969-36fa19521a4f?auto=format&fit=crop&w=650&q=80" },
  ],
};

const hotelCities = ["New Delhi", "Mumbai", "Bengaluru", "Hyderabad", "Chennai"];

// ── Destination images for "Top Hotel Destinations" View All ──
const destinationImages: Record<string, string> = {
  "Mumbai":    "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80",
  "Delhi":     "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80",
  "Goa":       "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80",
  "Jaipur":    "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=600&q=80",
  "Kerala":    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80",
  "Agra":      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80",
  "Manali":    "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80",
  "Shimla":    "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80",
};

const fares = [
  { city: "Bathinda, Punjab",          date: "Tue, 16 Jun", price: "₹1,680", img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=650&q=80" },
  { city: "Hissar, Haryana",           date: "Sun, 14 Jun", price: "₹2,133", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=650&q=80" },
  { city: "Gwalior, Madhya Pradesh",   date: "Mon, 22 Jun", price: "₹2,274", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=650&q=80" },
  { city: "Jaipur, Rajasthan",         date: "Mon, 24 Aug", price: "₹2,696", img: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=650&q=80" },
  { city: "Ayodhya, Uttar Pradesh",    date: "Thu, 09 Jul", price: "₹2,740", img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=650&q=80" },
];

const fareOrigins = ["New Delhi", "Mumbai", "Bengaluru", "Hyderabad"];

const flightRoutes = [
  { title: "Mumbai Flights",    sub: "To: Goa · Delhi · Bangalore · Ahmedabad",       from: "Mumbai" },
  { title: "Delhi Flights",     sub: "To: Mumbai · Goa · Bangalore · Pune",           from: "Delhi" },
  { title: "Kolkata Flights",   sub: "To: Mumbai · Delhi · Bangalore · Bagdogra",     from: "Kolkata" },
  { title: "Chennai Flights",   sub: "To: Mumbai · Delhi · Madurai · Coimbatore",     from: "Chennai" },
  { title: "Hyderabad Flights", sub: "To: Mumbai · Goa · Bangalore · Delhi",          from: "Hyderabad" },
  { title: "Ahmedabad Flights", sub: "To: Mumbai · Delhi · Bangalore · Goa",          from: "Ahmedabad" },
];

const topFlightRoutes = [
  { from: "Delhi",     to: "Mumbai",    price: "₹2,499" },
  { from: "Mumbai",    to: "Bangalore", price: "₹1,899" },
  { from: "Delhi",     to: "Goa",       price: "₹3,299" },
  { from: "Chennai",   to: "Delhi",     price: "₹2,899" },
  { from: "Kolkata",   to: "Mumbai",    price: "₹3,499" },
  { from: "Bangalore", to: "Hyderabad", price: "₹1,499" },
];

const trainRoutes = [
  { from: "Delhi",   to: "Mumbai",   name: "Rajdhani Express",  price: "₹1,245" },
  { from: "Mumbai",  to: "Pune",     name: "Deccan Queen",      price: "₹185" },
  { from: "Delhi",   to: "Jaipur",   name: "Shatabdi Express",  price: "₹755" },
  { from: "Chennai", to: "Bangalore",name: "Brindavan Express", price: "₹395" },
  { from: "Delhi",   to: "Kolkata",  name: "Poorva Express",    price: "₹985" },
  { from: "Mumbai",  to: "Goa",      name: "Mandovi Express",   price: "₹625" },
];

function SectionHeader({ title, eyebrow, href, action = "View All" }: { title: string; eyebrow?: string; href?: string; action?: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#087bf4]">{eyebrow}</p>}
        <h2 className="font-heading text-2xl font-bold text-gray-950 sm:text-3xl">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-bold text-[#ff6d15] transition hover:border-[#ff6d15] hover:bg-white">
          {action} <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

// ── Hotel Deals ───────────────────────────────────────────────
function HotelDeals() {
  const [activeCity, setActiveCity] = useState("New Delhi");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const hotels = hotelData[activeCity] ?? [];

  return (
    <section className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6">
      <div className="rounded-2xl bg-gradient-to-br from-[#fff7df] via-[#eef7ff] to-[#f7f3ff] p-5 shadow-[0_16px_45px_rgba(15,23,42,0.12)] sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-heading text-3xl font-bold text-gray-950">Best Deals for Hotels</h2>
          <div className="flex flex-wrap items-center gap-2">
            {hotelCities.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => { setActiveCity(city); scrollerRef.current?.scrollTo({ left: 0, behavior: "smooth" }); }}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  activeCity === city
                    ? "bg-[#087bf4] text-white"
                    : "border border-gray-400 bg-white/60 text-gray-800 hover:border-[#087bf4] hover:text-[#087bf4]"
                )}
              >
                {city}
              </button>
            ))}
            <Link href="/hotels" className="ml-2 flex items-center gap-1 text-sm font-semibold text-[#ff6d15]">
              View all <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="relative">
          <div ref={scrollerRef} className="flex gap-5 overflow-x-auto pb-2 scroll-smooth" style={{ scrollbarWidth: "none" }}>
            {hotels.map((h) => (
              <Link key={h.name} href={`/hotels/search?city=${encodeURIComponent(activeCity)}`}
                className="min-w-[270px] max-w-[270px] flex-shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 hover:shadow-md transition-shadow">
                <div className="relative h-[160px]">
                  <Image src={h.img} alt={h.name} fill sizes="270px" className="object-cover" unoptimized />
                  <span className="absolute left-3 top-3 rounded-full bg-[#168a45] px-2 py-0.5 text-xs font-semibold text-white">₹ Best Price Guarantee</span>
                </div>
                <div className="p-4">
                  <h3 className="truncate text-base font-bold text-gray-950">{h.name}</h3>
                  <p className="mt-0.5 text-sm text-gray-500">{h.area}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-700">
                      <b className="rounded bg-gray-900 px-1.5 py-0.5 text-white">{h.rating}</b> Excellent
                    </span>
                    <span className="text-lg font-bold text-gray-900">{h.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <button type="button" onClick={() => scrollerRef.current?.scrollBy({ left: -290, behavior: "smooth" })}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[#087bf4] shadow-xl border border-gray-100">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" onClick={() => scrollerRef.current?.scrollBy({ left: 290, behavior: "smooth" })}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[#087bf4] shadow-xl border border-gray-100">
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Top Hotel Destinations (View All) ─────────────────────────
function TopHotelDestinations() {
  const destinations = [
    { city: "Mumbai", label: "Mumbai", price: "₹2,500" },
    { city: "Delhi",  label: "Delhi",  price: "₹1,800" },
    { city: "Goa",    label: "Goa",    price: "₹3,200" },
    { city: "Jaipur", label: "Jaipur", price: "₹1,500" },
    { city: "Kerala", label: "Kerala", price: "₹2,200" },
    { city: "Agra",   label: "Agra",   price: "₹1,200" },
    { city: "Manali", label: "Manali", price: "₹2,800" },
    { city: "Shimla", label: "Shimla", price: "₹1,900" },
  ];

  return (
    <section className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6">
      <SectionHeader title="Top Hotel Destinations" eyebrow="Stays people love" href="/hotels" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {destinations.map(({ city, label, price }) => (
          <Link
            key={city}
            href={`/hotels/search?city=${encodeURIComponent(city)}`}
            className="group relative block h-[180px] overflow-hidden rounded-2xl shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <Image
              src={destinationImages[city] ?? "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"}
              alt={label}
              fill
              sizes="300px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-gray-900 shadow-sm">
              {price}/night
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="text-base font-bold text-white">{label}</div>
              <div className="mt-1 flex items-center justify-between text-xs font-semibold text-white/85">
                <span>Explore hotels</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ── Cheapest Fares ────────────────────────────────────────────
function CheapestFares() {
  const [origin, setOrigin] = useState("New Delhi");
  const [originOpen, setOriginOpen] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6">
      <div className="rounded-2xl bg-white p-8 shadow-[0_16px_45px_rgba(15,23,42,0.12)]">
        <h2 className="relative mb-6 flex flex-wrap items-center gap-2 font-heading text-2xl font-bold">
          Cheapest Fares From
          <button
            type="button"
            onClick={() => setOriginOpen((o) => !o)}
            className="inline-flex items-center gap-1 rounded-full border border-gray-400 px-3 py-1 text-base font-medium"
          >
            {origin} <ChevronDown className="h-4 w-4" />
          </button>
          {originOpen && (
            <div className="absolute left-0 top-12 z-20 w-52 overflow-hidden rounded-xl border border-gray-200 bg-white py-2 shadow-xl sm:left-[260px]">
              {fareOrigins.map((city) => (
                <button key={city} type="button"
                  onClick={() => { setOrigin(city); setOriginOpen(false); scrollerRef.current?.scrollTo({ left: 0 }); }}
                  className="block w-full px-4 py-2 text-left text-sm font-medium text-gray-700 hover:bg-[#eef7ff] hover:text-[#087bf4]">
                  {city}
                </button>
              ))}
            </div>
          )}
        </h2>
        <div className="relative">
          <div ref={scrollerRef} className="flex gap-5 overflow-x-auto pb-2 scroll-smooth" style={{ scrollbarWidth: "none" }}>
            {fares.map((f) => (
              <Link key={f.city} href={`/flights/search?from=${encodeURIComponent(origin)}&to=${encodeURIComponent(f.city)}`}
                className="min-w-[280px] max-w-[280px] flex-shrink-0 overflow-hidden rounded-2xl border border-gray-200 bg-white hover:shadow-md transition-shadow">
                <div className="relative h-[165px]">
                  <Image src={f.img} alt={f.city} fill sizes="280px" className="object-cover" unoptimized />
                </div>
                <div className="p-4">
                  <h3 className="truncate text-lg font-bold text-gray-950">{f.city}</h3>
                  <p className="mt-1 text-sm text-gray-500">{f.date}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-lg font-bold">{f.price} <span className="text-sm font-medium text-gray-500">onwards</span></span>
                    <span className="rounded-lg border border-[#ff6d15] px-3 py-1.5 text-sm font-semibold text-[#ff6d15]">Book Flight</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <button type="button" onClick={() => scrollerRef.current?.scrollBy({ left: -300, behavior: "smooth" })}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[#087bf4] shadow-xl border border-gray-100">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" onClick={() => scrollerRef.current?.scrollBy({ left: 300, behavior: "smooth" })}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[#087bf4] shadow-xl border border-gray-100">
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Popular Flight Routes ─────────────────────────────────────
function PopularFlightRoutes() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? flightRoutes : flightRoutes.slice(0, 3);

  return (
    <section className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6">
      <SectionHeader title="Popular Flight Routes" eyebrow="Most searched flights" href="/flights" />
      <div className="grid gap-4 lg:grid-cols-3">
        {visible.map((r, i) => (
          <Link key={r.title} href={`/flights/search?from=${encodeURIComponent(r.from)}`}
            className="group relative min-h-[126px] overflow-hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-xl">
            <div className="absolute inset-y-0 right-0 w-28 bg-cover bg-center opacity-90 transition group-hover:scale-105" style={{ backgroundImage: `url(${fares[i % fares.length].img})` }} />
            <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-r from-white via-white/85 to-transparent" />
            <div className="relative max-w-[78%]">
              <span className="mb-3 inline-grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-[#087bf4]">
                <Plane className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-gray-950">{r.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-gray-600">{r.sub}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#ff6d15]">
                Search flights <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
      <button type="button" onClick={() => setExpanded((v) => !v)}
        className="mx-auto mt-6 flex items-center gap-2 text-sm font-semibold text-[#ff6d15]">
        {expanded ? "View Less" : "View More"} <ChevronDown className={cn("h-4 w-4 transition", expanded && "rotate-180")} />
      </button>
    </section>
  );
}

// ── Top Flight Routes ─────────────────────────────────────────
function TopFlightRoutes() {
  return (
    <section className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6">
      <SectionHeader title="Top Flight Routes" eyebrow="Quick booking" href="/flights" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {topFlightRoutes.map((r) => (
          <Link key={`${r.from}-${r.to}`}
            href={`/flights/search?from=${encodeURIComponent(r.from)}&to=${encodeURIComponent(r.to)}`}
            className="group rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:ring-blue-300 hover:shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-[#ff6d15]">
                <Plane className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700">{r.price}</span>
            </div>
            <div className="text-sm font-bold text-gray-950">{r.from}</div>
            <div className="my-2 flex items-center gap-2 text-gray-300">
              <span className="h-px flex-1 bg-gray-200" />
              <ArrowRight className="h-4 w-4 text-[#087bf4]" />
              <span className="h-px flex-1 bg-gray-200" />
            </div>
            <div className="text-sm font-bold text-gray-950">{r.to}</div>
            <div className="mt-3 text-xs font-bold text-[#ff6d15]">Book now</div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ── Popular Train Routes ──────────────────────────────────────
function PopularTrainRoutes() {
  return (
    <section className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6">
      <SectionHeader title="Popular Train Routes" eyebrow="IRCTC favourites" href="/trains" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {trainRoutes.map((r) => (
          <Link key={`${r.from}-${r.to}`}
            href={`/trains/search?from=${encodeURIComponent(r.from)}&to=${encodeURIComponent(r.to)}&class=ALL`}
            className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:ring-blue-300 hover:shadow-xl">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-[#087bf4]">
                <TrainFront className="h-6 w-6" />
              </span>
              <div className="min-w-0">
              <div className="truncate text-sm font-bold text-gray-900 group-hover:text-blue-600">{r.from} → {r.to}</div>
              <div className="text-xs text-gray-500 mt-0.5">{r.name}</div>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-sm font-bold text-orange-500">{r.price}</div>
              <div className="mt-1 text-xs font-bold text-gray-400 group-hover:text-[#ff6d15]">Search</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ── Top Train Routes ──────────────────────────────────────────
function TopTrainRoutes() {
  const routes = [
    { from: "Delhi", to: "Agra",    name: "Gatimaan Express", price: "₹755" },
    { from: "Mumbai", to: "Surat",  name: "Shatabdi Express", price: "₹490" },
    { from: "Delhi", to: "Chandigarh", name: "Himalayan Queen", price: "₹325" },
    { from: "Bangalore", to: "Mysore", name: "Shatabdi Express", price: "₹265" },
    { from: "Chennai", to: "Coimbatore", name: "Kovai Express", price: "₹415" },
    { from: "Hyderabad", to: "Vijayawada", name: "Rajdhani Exp", price: "₹545" },
  ];
  return (
    <section className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6">
      <SectionHeader title="Top Train Routes" eyebrow="Fast rail links" href="/trains" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {routes.map((r) => (
          <Link key={`${r.from}-${r.to}`}
            href={`/trains/search?from=${encodeURIComponent(r.from)}&to=${encodeURIComponent(r.to)}&class=ALL`}
            className="group rounded-2xl bg-gradient-to-br from-white to-slate-50 p-4 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:ring-blue-300 hover:shadow-xl">
            <div className="mb-3 flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-50 text-[#087bf4]">
                <TrainFront className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#ff6d15]">{r.price}</span>
            </div>
            <div className="text-sm font-bold text-gray-950">{r.from} → {r.to}</div>
            <div className="mt-1 text-xs text-gray-500">{r.name}</div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#087bf4]">
              Check trains <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ── Plan Your Trip ────────────────────────────────────────────
function PlanYourTrip() {
  const trips = [
    { label: "Weekend Getaways",  href: "/holidays?type=weekend",      img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80" },
    { label: "Beach Holidays",    href: "/holidays?type=beach",         img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
    { label: "Hill Stations",     href: "/holidays?type=hills",         img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80" },
    { label: "Heritage Tours",    href: "/holidays?type=heritage",      img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80" },
    { label: "Adventure Travel",  href: "/holidays?type=adventure",     img: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=600&q=80" },
    { label: "International",     href: "/holidays?type=international", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80" },
  ];
  return (
    <section className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6">
      <SectionHeader title="Plan Your Trip" eyebrow="Ideas for your next break" href="/holidays" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {trips.map((t) => (
          <Link key={t.label} href={t.href}
            className="group relative block h-[155px] overflow-hidden rounded-2xl shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-xl">
            <Image src={t.img} alt={t.label} fill sizes="200px" className="object-cover transition-transform duration-300 group-hover:scale-105" unoptimized />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <div className="text-sm font-bold text-white">{t.label}</div>
              <div className="mt-1 flex items-center gap-1 text-xs font-semibold text-white/80">
                Explore <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function PopularAirlines() {
  return (
    <section className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6">
      <h2 className="mb-5 font-heading text-2xl font-bold text-gray-950 sm:text-3xl">Popular Domestic Airlines</h2>
      <div className="grid overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm sm:grid-cols-3 lg:grid-cols-6">
        {airlines.map((airline) => (
          <Link key={airline.slug} href={`/airlines/${airline.slug}`}
            className="group flex min-h-[132px] flex-col items-center justify-center gap-2 border-b border-gray-100 px-4 py-6 transition hover:bg-blue-50/60 sm:border-r sm:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(3n)]:border-r lg:[&:nth-child(6n)]:border-r-0 lg:border-b-0">
            <AirlineLogo airline={airline} size="md" className="transition group-hover:-translate-y-1" />
            <span className="text-center text-base font-semibold text-[#086ff0] group-hover:underline">{airline.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ── Bus Trust ─────────────────────────────────────────────────
function BusTrust() {
  const cards = [
    ["6,50,000+ Bus Routes",  "offering unparalleled choices for your travel needs",    Plane,       "bg-[#effcf3]"],
    ["6200+ Bus Partners",    "ranging from State RTCs to private partners",             Bus,         "bg-[#eef7ff]"],
    ["Fastest Bus Booking",   "swift and seamless bus ticket booking experience",        Zap,         "bg-[#fff5df]"],
    ["24/7 Customer Support", "available for all your bus booking needs",               Headphones,  "bg-[#f5efff]"],
    ["Instant Refunds",       "with easy cancellation charges",                          ShieldCheck, "bg-[#fff1f1]"],
  ] as const;

  return (
    <section className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6">
      <h2 className="mb-3 font-heading text-2xl font-bold text-gray-950">Why Choose Siddharth Travels for Bus Ticket Booking?</h2>
      <p className="mb-6 text-base leading-7 text-gray-600">
        Siddharth Travels makes it easy for travellers to find and book bus tickets without any hassle. We connect you with trusted bus operators and provide a simple booking experience for every route.
      </p>
      <div className="flex gap-5 overflow-x-auto pb-3" style={{ scrollbarWidth: "none" }}>
        {cards.map(([title, copy, Icon, bg]) => (
          <div key={title} className={`flex min-w-[260px] items-center gap-4 rounded-lg ${bg} p-5`}>
            <Icon className="h-10 w-10 shrink-0 text-[#087bf4]" />
            <div>
              <h3 className="text-base font-bold text-gray-900">{title}</h3>
              <p className="mt-1 text-sm text-gray-700">{copy}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function DestinationsSection() {
  return (
    <>
      <HotelDeals />
      <CheapestFares />
      <PopularFlightRoutes />
      <TopFlightRoutes />
      <PopularTrainRoutes />
      <TopTrainRoutes />
      <TopHotelDestinations />
      <PlanYourTrip />
      <PopularAirlines />
      <BusTrust />
    </>
  );
}
