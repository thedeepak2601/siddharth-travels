import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink, Plane, ShieldCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SearchWidget } from "@/components/home/SearchWidget";
import { AirlineLogo } from "@/components/ui/AirlineLogo";
import { airlines, getAirline } from "@/lib/airlines";
import { formatCurrency } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return airlines.map((airline) => ({ slug: airline.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const airline = getAirline(slug);
  return {
    title: airline ? `${airline.name} Flight Booking - Siddharth Travels` : "Airline Flight Booking",
  };
}

export default async function AirlinePage({ params }: PageProps) {
  const { slug } = await params;
  const airline = getAirline(slug);

  if (!airline) notFound();

  const otherAirlines = airlines.filter((item) => item.slug !== airline.slug).slice(0, 5);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <section className="border-b border-gray-200 bg-white shadow-sm">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
            <SearchWidget />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <nav className="mb-7 flex flex-wrap items-center gap-2 text-sm font-semibold">
            <Link href="/" className="text-[#087bf4] hover:underline">Home</Link>
            <span className="text-gray-300">/</span>
            <Link href="/airlines" className="text-[#087bf4] hover:underline">Airlines</Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900">{airline.name}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1fr_330px]">
            <div>
              <h1 className="font-heading text-3xl font-bold text-gray-950">{airline.name} Flight Booking</h1>
              <p className="mt-5 max-w-4xl text-lg leading-8 text-gray-600">
                {airline.description} We offer full instant refunds when you cancel your flight with assured fares. No documentation required and no questions asked.
              </p>

              <h2 className="mt-10 font-heading text-3xl font-bold text-gray-950">{airline.name} Domestic Flights</h2>
              <div className="mt-6 space-y-5">
                {airline.routes.map((route, index) => {
                  const id = `${airline.code}${6966 + index}`;
                  const searchHref = `/flights/search?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}&airline=${encodeURIComponent(airline.name)}`;
                  const bookHref = `/flights/book?id=${encodeURIComponent(id)}&from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}&departure=2026-06-19`;

                  return (
                    <article key={`${route.from}-${route.to}`} className="grid gap-4 rounded-xl bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.14)] ring-1 ring-gray-100 md:grid-cols-[230px_1fr_230px] md:items-center">
                      <div className="flex items-center gap-4">
                        <AirlineLogo airline={airline} size="sm" />
                        <div>
                          <h3 className="text-base font-bold text-gray-950">{airline.name}</h3>
                          <p className="text-sm text-gray-500">{id}</p>
                        </div>
                      </div>

                      <Link href={searchHref} className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-xl px-1 py-2 transition hover:bg-gray-50">
                        <div>
                          <div className="font-heading text-2xl font-bold text-gray-950">{route.departure}</div>
                          <p className="text-sm font-medium text-gray-500">{route.from}</p>
                        </div>
                        <div className="min-w-[96px] text-center">
                          <p className="text-xs font-semibold text-gray-500">{route.duration}</p>
                          <div className="my-1 h-px bg-gray-300" />
                          <p className="text-xs font-semibold text-gray-500">Non Stop</p>
                        </div>
                        <div className="text-right">
                          <div className="font-heading text-2xl font-bold text-gray-950">{route.arrival}</div>
                          <p className="text-sm font-medium text-gray-500">{route.to}</p>
                        </div>
                      </Link>

                      <div className="flex items-center justify-between gap-4 md:justify-end">
                        <div className="text-right">
                          <div className="font-heading text-3xl font-bold text-gray-950">{formatCurrency(route.price)}</div>
                          <p className="text-sm text-gray-500">{route.date} · Cheapest Fare</p>
                        </div>
                        <Link href={bookHref} className="rounded-xl bg-[#ff6d15] px-8 py-3 text-base font-bold text-white transition hover:bg-[#ea580c]">
                          Select
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <aside className="space-y-6">
              <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div className="grid h-36 place-items-center" style={{ backgroundColor: airline.brand }}>
                  <AirlineLogo airline={airline} size="lg" />
                </div>
                <div className="space-y-5 p-6">
                  <h2 className="font-heading text-xl font-bold text-gray-950">{airline.name} Airline Info</h2>
                  <div>
                    <p className="text-sm font-semibold text-gray-400">Airline Code</p>
                    <p className="mt-1 text-base font-semibold text-gray-950">{airline.code}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-400">Contact Info</p>
                    <p className="mt-1 text-base font-semibold text-gray-950">{airline.contact}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-400">Corporate Office</p>
                    <p className="mt-1 text-base leading-6 text-gray-950">{airline.office}</p>
                  </div>
                  <div className="space-y-3 text-sm font-semibold text-[#087bf4]">
                    <a href={`https://${airline.website}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:underline">
                      {airline.website} <ExternalLink className="h-4 w-4" />
                    </a>
                    <Link href={`/flights/search?airline=${encodeURIComponent(airline.name)}`} className="flex items-center gap-2 hover:underline">
                      {airline.name} Flight Status <ExternalLink className="h-4 w-4" />
                    </Link>
                    <Link href="/flights" className="flex items-center gap-2 hover:underline">
                      {airline.name} Web Check-in <ExternalLink className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="font-heading text-xl font-bold text-gray-950">Popular Domestic Airlines</h2>
                <div className="mt-5 space-y-4">
                  {otherAirlines.map((item) => (
                    <Link key={item.slug} href={`/airlines/${item.slug}`} className="flex items-center gap-4 rounded-xl p-2 transition hover:bg-blue-50">
                      <AirlineLogo airline={item} size="sm" />
                      <span className="font-semibold text-[#087bf4]">{item.name}</span>
                    </Link>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl bg-blue-50 p-5 text-blue-950">
                <div className="flex gap-3">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#087bf4]" />
                  <div>
                    <h3 className="font-bold">Assured fares available</h3>
                    <p className="mt-1 text-sm leading-6 text-blue-900">
                      Choose refundable fares for easier cancellation and faster support.
                    </p>
                  </div>
                </div>
              </section>

              <Link href="/flights" className="flex items-center justify-center gap-2 rounded-2xl bg-[#ff6d15] px-5 py-4 font-bold text-white transition hover:bg-[#ea580c]">
                <Plane className="h-5 w-5" />
                Search all flights
              </Link>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
