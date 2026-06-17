"use client";
import { useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { generateMockBuses } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";
import { Bus, Star } from "lucide-react";
import toast from "react-hot-toast";

function BusCard({ bus }: { bus: ReturnType<typeof generateMockBuses>[0] }) {
  return (
    <Card className="overflow-hidden hover:border-primary-200 transition-all">
      <div className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Bus className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-heading font-semibold text-gray-900">{bus.operator}</div>
                  <div className="text-xs text-gray-400">{bus.type}</div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                <span className="font-semibold">{bus.rating.toFixed(1)}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 my-3">
              <div>
                <div className="font-heading font-bold text-xl text-gray-900">{bus.departure}</div>
                <div className="text-xs text-gray-500">{bus.from}</div>
              </div>
              <div className="flex-1 flex flex-col items-center">
                <div className="text-xs text-gray-400">{bus.duration}</div>
                <div className="w-full h-px bg-gray-200" />
              </div>
              <div>
                <div className="font-heading font-bold text-xl text-gray-900">{bus.arrival}</div>
                <div className="text-xs text-gray-500">{bus.to}</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {bus.amenities.map((a) => (
                <Badge key={a} variant="info" className="text-xs">{a}</Badge>
              ))}
              <Badge variant="success" className="text-xs">{bus.seatsAvailable} seats left</Badge>
            </div>
          </div>

          <div className="flex flex-col items-end justify-between gap-3">
            <div className="text-right">
              <div className="font-heading font-bold text-xl text-gray-900">{formatCurrency(bus.price)}</div>
              <div className="text-xs text-gray-400">per person</div>
            </div>
            <Button size="sm" onClick={() => toast.success("Seat selection coming soon!")}>
              Select Seats
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

function BusSearchContent() {
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "Mumbai";
  const to = searchParams.get("to") || "Pune";
  const buses = useMemo(() => generateMockBuses(from, to), [from, to]);

  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-screen">
        <div className="bg-secondary py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h1 className="font-heading font-bold text-xl text-white">
              Buses: {from} → {to}
            </h1>
            <p className="text-blue-200 text-sm">{buses.length} buses available</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-4">
          {buses.map(bus => <BusCard key={bus.id} bus={bus} />)}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function BusSearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>}>
      <BusSearchContent />
    </Suspense>
  );
}
