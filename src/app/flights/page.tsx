import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SearchWidget } from "@/components/home/SearchWidget";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";

export const metadata: Metadata = {
  title: "Book Cheap Flights - Best Flight Deals",
};

export default function FlightsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-7xl">
            <SearchWidget />
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#087bf4]">Quick booking</p>
                <h2 className="font-heading text-3xl font-bold text-gray-950">Popular Flight Routes</h2>
              </div>
              <Link href="/" className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-bold text-[#ff6d15] transition hover:border-[#ff6d15] hover:bg-white">
                Explore more <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { from: "Delhi", to: "Mumbai", price: "₹2,499", code: "DEL-BOM" },
                { from: "Mumbai", to: "Bangalore", price: "₹1,899", code: "BOM-BLR" },
                { from: "Delhi", to: "Goa", price: "₹3,299", code: "DEL-GOI" },
                { from: "Chennai", to: "Delhi", price: "₹2,899", code: "MAA-DEL" },
                { from: "Kolkata", to: "Mumbai", price: "₹3,499", code: "CCU-BOM" },
                { from: "Bangalore", to: "Hyderabad", price: "₹1,499", code: "BLR-HYD" },
                { from: "Pune", to: "Delhi", price: "₹2,799", code: "PNQ-DEL" },
                { from: "Ahmedabad", to: "Chennai", price: "₹3,999", code: "AMD-MAA" },
              ].map((route) => (
                <a
                  key={route.code}
                  href={`/flights/search?from=${route.from}&to=${route.to}`}
                  className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:ring-blue-300 hover:shadow-xl"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-50 text-[#ff6d15]">
                      <Plane className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">{route.price}</span>
                  </div>
                  <div className="text-sm font-bold text-gray-950">{route.from}</div>
                  <div className="my-2 flex items-center gap-2">
                    <span className="h-px flex-1 bg-gray-200" />
                    <ArrowRight className="h-4 w-4 text-[#087bf4]" />
                    <span className="h-px flex-1 bg-gray-200" />
                  </div>
                  <div className="text-sm font-bold text-gray-950">{route.to}</div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-400">{route.code}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#ff6d15]">
                      Book now <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
