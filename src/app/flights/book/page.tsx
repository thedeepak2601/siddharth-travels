"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Badge, Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { generateMockFlights } from "@/lib/mockData";
import { formatCurrency, getDuration } from "@/lib/utils";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Luggage,
  Plane,
  ShieldCheck,
  UserRound,
} from "lucide-react";

function FlightBookContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "";
  const from = searchParams.get("from") || "New Delhi";
  const to = searchParams.get("to") || "Mumbai";
  const departure = searchParams.get("departure") || new Date().toISOString().split("T")[0];
  const [booking, setBooking] = useState(false);

  const flights = useMemo(() => generateMockFlights(from, to, departure), [from, to, departure]);
  const flight = flights.find((item) => item.id === id) ?? flights[0];
  const taxes = Math.round(flight.price * 0.12);
  const convenienceFee = 299;
  const total = flight.price + taxes + convenienceFee;

  const confirmBooking = () => {
    setBooking(true);
    window.setTimeout(() => {
      toast.success("Flight booked successfully!");
      router.push("/dashboard/bookings?tab=Flights");
    }, 700);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <section className="bg-secondary py-8 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Link href={`/flights/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&departure=${encodeURIComponent(departure)}`}
              className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-100 hover:text-white">
              <ArrowLeft className="h-4 w-4" />
              Back to flight results
            </Link>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-200">Review your booking</p>
                <h1 className="mt-1 font-heading text-3xl font-bold">{from} → {to}</h1>
                <p className="mt-1 text-blue-100">{departure} · {flight.class} · {flight.airline} {flight.flightNumber}</p>
              </div>
              <Badge variant="success" className="w-fit bg-green-100 text-green-800">
                <ShieldCheck className="mr-1 h-3.5 w-3.5" />
                Secure checkout
              </Badge>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-5">
            <Card className="overflow-hidden">
              <div className="border-b border-gray-100 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                      <Plane className="h-6 w-6" />
                    </span>
                    <div>
                      <h2 className="font-heading text-xl font-bold text-gray-950">{flight.airline}</h2>
                      <p className="text-sm text-gray-500">{flight.flightNumber} · Airbus A320</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-heading text-2xl font-bold text-gray-950">{formatCurrency(flight.price)}</div>
                    <p className="text-xs text-green-600">Save {formatCurrency(flight.originalPrice - flight.price)}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 p-5 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">Departure</p>
                  <div className="mt-1 font-heading text-3xl font-bold text-gray-950">{flight.departure}</div>
                  <p className="mt-1 text-sm font-semibold text-gray-700">{from}</p>
                </div>
                <div className="flex items-center gap-3 sm:flex-col">
                  <span className="h-px flex-1 bg-gray-200 sm:h-10 sm:w-px" />
                  <div className="rounded-full bg-gray-50 px-4 py-2 text-center text-xs font-bold text-gray-500">
                    {getDuration(flight.duration)}
                    <div className="text-green-600">{flight.stops === 0 ? "Non Stop" : `${flight.stops} Stop`}</div>
                  </div>
                  <span className="h-px flex-1 bg-gray-200 sm:h-10 sm:w-px" />
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">Arrival</p>
                  <div className="mt-1 font-heading text-3xl font-bold text-gray-950">{flight.arrival}</div>
                  <p className="mt-1 text-sm font-semibold text-gray-700">{to}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-gray-100 p-5">
                <Badge variant="info">
                  <Luggage className="mr-1 h-3.5 w-3.5" />
                  Check-in baggage {flight.baggage}
                </Badge>
                <Badge variant={flight.refundable ? "success" : "warning"}>
                  {flight.refundable ? "Refundable fare" : "Partially refundable"}
                </Badge>
                <Badge variant="orange">Only {flight.seatsLeft} seats left</Badge>
              </div>
            </Card>

            <Card className="p-5">
              <h2 className="mb-4 flex items-center gap-2 font-heading text-xl font-bold text-gray-950">
                <UserRound className="h-5 w-5 text-[#087bf4]" />
                Traveller Details
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-gray-700">Full name</span>
                  <input className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#087bf4]" defaultValue="Traveller" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-gray-700">Mobile number</span>
                  <input className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#087bf4]" defaultValue="+91 98765 43210" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-sm font-semibold text-gray-700">Email</span>
                  <input className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#087bf4]" defaultValue="traveller@example.com" />
                </label>
              </div>
            </Card>
          </div>

          <aside className="space-y-5">
            <Card className="p-5">
              <h2 className="mb-4 font-heading text-xl font-bold text-gray-950">Fare Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Base fare</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(flight.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Taxes & fees</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(taxes)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Convenience fee</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(convenienceFee)}</span>
                </div>
                <div className="border-t border-gray-100 pt-3">
                  <div className="flex justify-between font-heading text-xl font-bold text-gray-950">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>
              </div>
              <Button loading={booking} onClick={confirmBooking} className="mt-5 w-full" size="lg">
                <CreditCard className="h-4 w-4" />
                Pay & Confirm
              </Button>
            </Card>

            <Card className="bg-green-50 p-5 ring-1 ring-green-100">
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
                <div>
                  <h3 className="font-bold text-green-900">Instant confirmation</h3>
                  <p className="mt-1 text-sm leading-6 text-green-800">
                    Your ticket will appear in My Bookings after payment confirmation.
                  </p>
                </div>
              </div>
            </Card>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default function FlightBookPage() {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" /></div>}>
      <FlightBookContent />
    </Suspense>
  );
}
