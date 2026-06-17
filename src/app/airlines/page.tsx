import Link from "next/link";
import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AirlineLogo } from "@/components/ui/AirlineLogo";
import { airlines } from "@/lib/airlines";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Popular Domestic Airlines - Siddharth Travels",
};

export default function AirlinesPage() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087bf4]">Flight partners</p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-gray-950">Popular Domestic Airlines</h1>
          <div className="mt-8 grid overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm sm:grid-cols-3 lg:grid-cols-6">
            {airlines.map((airline) => (
              <Link key={airline.slug} href={`/airlines/${airline.slug}`}
                className="group flex min-h-[148px] flex-col items-center justify-center gap-3 border-b border-gray-100 px-4 py-6 transition hover:bg-blue-50/60 sm:border-r sm:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(3n)]:border-r lg:[&:nth-child(6n)]:border-r-0 lg:border-b-0">
                <AirlineLogo airline={airline} size="md" className="transition group-hover:-translate-y-1" />
                <span className="text-center text-base font-semibold text-[#086ff0] group-hover:underline">{airline.name}</span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-400 group-hover:text-[#ff6d15]">
                  View flights <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
