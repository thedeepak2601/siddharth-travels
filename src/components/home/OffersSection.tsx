"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft, CreditCard, Plane, ShieldCheck, Ticket } from "lucide-react";
import { cn } from "@/lib/utils";

const allOffers = [
  // Flights
  { category: "Flights", bank: "HDFC BANK",   title: "Get up to ₹2,000 Off",  copy: "on Domestic Flights with HDFC Bank Credit Card + Interest Free EMI", bg: "bg-[#fff0f1]", icon: Plane },
  { category: "Flights", bank: "ICICI Bank",  title: "Flat 12% Off",          copy: "on Flights with ICICI Bank Credit Card + Interest Free EMI",         bg: "bg-[#ffead6]", icon: CreditCard },
  { category: "Flights", bank: "Kotak",       title: "Flat 12% Off",          copy: "on Flights with Kotak Credit Card + Interest Free EMI",              bg: "bg-[#fff7df]", icon: CreditCard },
  { category: "Flights", bank: "YES BANK",    title: "Flat 12% Off",          copy: "on Flights with Yes Bank Credit Card + Interest Free EMI",           bg: "bg-[#e8f8f0]", icon: ShieldCheck },
  { category: "Flights", bank: "OneCard",     title: "Get up to ₹1,200 Off",  copy: "on Domestic Flights with OneCard Credit Card + Interest Free EMI",   bg: "bg-[#e5f3ff]", icon: CreditCard },
  { category: "Flights", bank: "AU BANK",     title: "Flat 10% Off",          copy: "on Flights + ₹1,500 joining bonus + 8 free domestic lounge visits",  bg: "bg-[#f2edff]", icon: Ticket },
  { category: "Flights", bank: "AXIS BANK",   title: "Get up to ₹1,500 Off",  copy: "on International Flights with Axis Bank Credit Card",                bg: "bg-[#e0f7fa]", icon: Plane },
  // Hotels
  { category: "Hotels",  bank: "FLAT 80%",    title: "Flat 80% Off",          copy: "on Hotel bookings. Use Code: FLAT80. Valid once per user",           bg: "bg-[#e5f3ff]", icon: ShieldCheck },
  { category: "Hotels",  bank: "HDFC BANK",   title: "Flat ₹700 Off",         copy: "on Domestic Hotels with HDFC Bank Credit Cards + Interest Free EMI", bg: "bg-[#fff0f1]", icon: CreditCard },
  { category: "Hotels",  bank: "ICICI Bank",  title: "Flat 12% Off",          copy: "on Domestic Hotels with ICICI Bank Credit Card EMI",                 bg: "bg-[#ffead6]", icon: CreditCard },
  { category: "Hotels",  bank: "Kotak",       title: "Flat 12% Off",          copy: "on Domestic Hotels with Kotak Retail Credit Cards + Interest Free EMI", bg: "bg-[#fff7df]", icon: CreditCard },
  { category: "Hotels",  bank: "SBI VISA",    title: "Flat 18% Off",          copy: "on select hotels with SBI VISA Debit Card",                          bg: "bg-[#ebfbef]", icon: ShieldCheck },
  { category: "Hotels",  bank: "STAYPLUS",    title: "Save ₹1,500",           copy: "on premium stays booked this week with StayPlus",                   bg: "bg-[#f2edff]", icon: Ticket },
  // Bank Offers
  { category: "Bank Offers", bank: "SBI VISA",  title: "Flat 12% Off",        copy: "on bank card bookings with instant discount",                        bg: "bg-[#ebfbef]", icon: ShieldCheck },
  { category: "Bank Offers", bank: "HDFC BANK", title: "10% Instant Discount", copy: "on all bookings with HDFC Bank Debit & Credit Cards",              bg: "bg-[#fff0f1]", icon: CreditCard },
  { category: "Bank Offers", bank: "ICICI Bank", title: "Up to ₹3,000 Off",   copy: "on flights, hotels & trains with ICICI Bank EMI transactions",      bg: "bg-[#ffead6]", icon: CreditCard },
  { category: "Bank Offers", bank: "AU BANK",    title: "Flat 15% Off",        copy: "on all travel bookings with AU Bank Credit Card",                   bg: "bg-[#f2edff]", icon: Ticket },
  { category: "Bank Offers", bank: "Kotak",      title: "Flat ₹500 Off",       copy: "on minimum booking of ₹3,000 with Kotak Debit Card",               bg: "bg-[#fff7df]", icon: CreditCard },
  // Trains
  { category: "Trains",  bank: "HDFC BANK",   title: "Get up to ₹750 Off",    copy: "on Train bookings with HDFC Bank Credit Card",                      bg: "bg-[#e6f4ff]", icon: Plane },
  { category: "Trains",  bank: "IRCTC+",      title: "No PG Fee on UPI",       copy: "Book train tickets with ₹0 payment gateway fee on UPI payments",   bg: "bg-[#effcf3]", icon: Ticket },
  { category: "Trains",  bank: "SBI VISA",    title: "Flat 10% Off",           copy: "on Tatkal train tickets with SBI VISA Credit Card",                 bg: "bg-[#ebfbef]", icon: ShieldCheck },
  { category: "Trains",  bank: "ICICI Bank",  title: "Flat 8% Off",            copy: "on train ticket bookings with ICICI Bank Credit Card",              bg: "bg-[#ffead6]", icon: CreditCard },
  { category: "Trains",  bank: "AU BANK",     title: "Flat ₹200 Off",          copy: "on train bookings of ₹1,000 or more with AU Bank Card",            bg: "bg-[#f2edff]", icon: Ticket },
];

const offerTabs = ["Flights", "Hotels", "Bank Offers", "Trains"];

const offerLinks: Record<string, string> = {
  Flights: "/flights",
  Hotels: "/hotels",
  "Bank Offers": "/flights?offer=bank",
  Trains: "/trains",
};

export function OffersSection() {
  const [activeTab, setActiveTab] = useState("Flights");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const filteredOffers = allOffers.filter((o) => o.category === activeTab);

  const scroll = (dir: number) => scrollerRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  return (
    <section className="bg-white py-6">
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold text-gray-950">Offers For You</h2>
          <div className="flex flex-wrap items-center gap-2">
            {offerTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => { setActiveTab(tab); scrollerRef.current?.scrollTo({ left: 0 }); }}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-semibold transition",
                  activeTab === tab
                    ? "bg-[#087bf4] text-white"
                    : "border border-gray-300 text-gray-700 hover:border-[#087bf4] hover:text-[#087bf4]"
                )}
              >
                {tab}
              </button>
            ))}
            <Link href={offerLinks[activeTab]} className="ml-2 flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-bold text-[#ff6d15] transition hover:border-[#ff6d15] hover:bg-white">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative">
          {/* Left arrow */}
          <button
            type="button"
            onClick={() => scroll(-1)}
            className="absolute left-0 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 -translate-x-1/2 place-items-center rounded-full bg-white text-[#087bf4] shadow-xl border border-gray-100"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            ref={scrollerRef}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-3"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {filteredOffers.map(({ category, bank, title, copy, bg, icon: Icon }, i) => (
              <Link
                key={i}
                href={offerLinks[category]}
                className={cn("group relative h-[190px] min-w-[300px] max-w-[300px] flex-shrink-0 overflow-hidden rounded-2xl p-5 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-xl", bg)}
              >
                <div className="inline-block rounded bg-white px-2 py-0.5 text-sm font-extrabold text-[#1261a6] shadow-sm">
                  {bank}
                </div>
                <h3 className="mt-3 max-w-[170px] font-heading text-xl font-bold leading-6 text-gray-950">
                  {title}
                </h3>
                <p className="mt-1 max-w-[175px] text-xs leading-4 text-gray-700">{copy}</p>
                <span className="absolute bottom-5 left-5 inline-flex items-center gap-1 text-xs font-bold text-[#ff6d15]">
                  Book now <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
                <Icon className="absolute bottom-4 right-4 h-16 w-16 rotate-[-15deg] opacity-20 text-gray-600" />
              </Link>
            ))}
          </div>

          {/* Right arrow */}
          <button
            type="button"
            onClick={() => scroll(1)}
            className="absolute right-0 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 translate-x-1/2 place-items-center rounded-full bg-white text-[#087bf4] shadow-xl border border-gray-100"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
