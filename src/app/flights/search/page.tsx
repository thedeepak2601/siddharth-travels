"use client";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SearchWidget } from "@/components/home/SearchWidget";
import { generateMockFlights, type Flight } from "@/lib/mockData";
import { formatCurrency, getDuration } from "@/lib/utils";
import {
  ChevronDown, ChevronUp, Plane,
  Luggage, RotateCcw
} from "lucide-react";

function FlightCard({ flight, onSelect }: { flight: Flight; onSelect: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const savings = flight.originalPrice - flight.price;

  return (
    <Card className="overflow-hidden hover:border-primary-200 transition-all">
      <div className="p-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {/* Airline */}
          <div className="flex items-center gap-3 sm:w-40">
            <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
              <Plane className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="font-semibold text-sm text-gray-900">{flight.airline}</div>
              <div className="text-xs text-gray-400">{flight.flightNumber}</div>
            </div>
          </div>

          {/* Route */}
          <div className="flex-1 flex items-center gap-3">
            <div className="text-center">
              <div className="font-heading font-bold text-xl text-gray-900">{flight.departure}</div>
              <div className="text-xs text-gray-500 font-medium">{flight.from.slice(0, 3).toUpperCase()}</div>
            </div>
            <div className="flex-1 flex flex-col items-center">
              <div className="text-xs text-gray-400">{getDuration(flight.duration)}</div>
              <div className="flex items-center gap-1 w-full">
                <div className="flex-1 h-px bg-gray-200" />
                {flight.stops === 0 ? (
                  <span className="text-xs text-green-600 font-medium whitespace-nowrap">Non Stop</span>
                ) : (
                  <span className="text-xs text-orange-600 font-medium whitespace-nowrap">{flight.stops} Stop</span>
                )}
                <div className="flex-1 h-px bg-gray-200" />
              </div>
              {flight.stops > 0 && (
                <div className="text-xs text-gray-400">{flight.stopCities?.join(", ")}</div>
              )}
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-xl text-gray-900">{flight.arrival}</div>
              <div className="text-xs text-gray-500 font-medium">{flight.to.slice(0, 3).toUpperCase()}</div>
            </div>
          </div>

          {/* Price */}
          <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start sm:text-right gap-3">
            <div>
              <div className="font-heading font-bold text-xl text-gray-900">{formatCurrency(flight.price)}</div>
              {savings > 0 && (
                <div className="text-xs text-green-600">Save {formatCurrency(savings)}</div>
              )}
              <div className="text-xs text-gray-400 line-through">{formatCurrency(flight.originalPrice)}</div>
            </div>
            <Button size="sm" onClick={onSelect} className="whitespace-nowrap">
              Book Now
            </Button>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-50">
          {flight.refundable && (
            <Badge variant="success" className="text-xs">
              <RotateCcw className="h-3 w-3 mr-1" />
              Refundable
            </Badge>
          )}
          <Badge variant="info" className="text-xs">
            <Luggage className="h-3 w-3 mr-1" />
            {flight.baggage}
          </Badge>
          {flight.seatsLeft <= 5 && (
            <Badge variant="warning" className="text-xs">
              Only {flight.seatsLeft} seats left
            </Badge>
          )}
          <button
            onClick={() => setExpanded(!expanded)}
            className="ml-auto flex items-center gap-1 text-xs text-primary-600 font-medium hover:text-primary-700"
          >
            Flight Details
            {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </button>
        </div>

        {expanded && (
          <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
            <div>
              <div className="text-xs text-gray-400 mb-0.5">Aircraft</div>
              <div className="font-medium text-gray-700">Airbus A320</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-0.5">Duration</div>
              <div className="font-medium text-gray-700">{getDuration(flight.duration)}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-0.5">Class</div>
              <div className="font-medium text-gray-700">{flight.class}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-0.5">Cabin Baggage</div>
              <div className="font-medium text-gray-700">7 kg</div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}

function FilterPanel({ flights, filters, setFilters }: {
  flights: Flight[];
  filters: { maxPrice: number; stops: number[]; airlines: string[] };
  setFilters: (f: typeof filters) => void;
}) {
  const maxP = Math.max(...flights.map(f => f.price));
  const allAirlines = [...new Set(flights.map(f => f.airline))];

  const toggleStop = (s: number) => {
    const next = filters.stops.includes(s) ? filters.stops.filter(x => x !== s) : [...filters.stops, s];
    setFilters({ ...filters, stops: next });
  };

  const toggleAirline = (a: string) => {
    const next = filters.airlines.includes(a) ? filters.airlines.filter(x => x !== a) : [...filters.airlines, a];
    setFilters({ ...filters, airlines: next });
  };

  return (
    <div className="space-y-5 bg-white rounded-xl border border-gray-100 p-5 shadow-card">
      <h3 className="font-semibold text-gray-900">Filters</h3>

      {/* Price */}
      <div>
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium text-gray-700">Max Price</span>
          <span className="text-primary-600 font-semibold">{formatCurrency(filters.maxPrice)}</span>
        </div>
        <input
          type="range"
          min={1000}
          max={maxP}
          value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-primary-500"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>₹1,000</span>
          <span>{formatCurrency(maxP)}</span>
        </div>
      </div>

      {/* Stops */}
      <div>
        <div className="font-medium text-gray-700 text-sm mb-2">Stops</div>
        <div className="space-y-2">
          {[{ label: "Non Stop", value: 0 }, { label: "1 Stop", value: 1 }].map(({ label, value }) => (
            <label key={value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.stops.includes(value)}
                onChange={() => toggleStop(value)}
                className="accent-primary-500"
              />
              <span className="text-sm text-gray-700">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Airlines */}
      <div>
        <div className="font-medium text-gray-700 text-sm mb-2">Airlines</div>
        <div className="space-y-2">
          {allAirlines.map((a) => (
            <label key={a} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.airlines.includes(a)}
                onChange={() => toggleAirline(a)}
                className="accent-primary-500"
              />
              <span className="text-sm text-gray-700">{a}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={() => setFilters({ maxPrice: maxP, stops: [], airlines: [] })}
        className="text-sm text-primary-600 hover:text-primary-700 font-medium"
      >
        Clear All Filters
      </button>
    </div>
  );
}

function FlightSearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const from = searchParams.get("from") || "DEL";
  const to = searchParams.get("to") || "BOM";
  const departure = searchParams.get("departure") || "";
  const [sort, setSort] = useState<"price" | "duration" | "departure">("price");

  const allFlights = useMemo(() => generateMockFlights(from, to, departure), [from, to, departure]);
  const maxPrice = Math.max(...allFlights.map(f => f.price));

  const [filters, setFilters] = useState({ maxPrice, stops: [] as number[], airlines: [] as string[] });

  const filtered = useMemo(() => {
    return allFlights
      .filter(f =>
        f.price <= filters.maxPrice &&
        (filters.stops.length === 0 || filters.stops.includes(f.stops)) &&
        (filters.airlines.length === 0 || filters.airlines.includes(f.airline))
      )
      .sort((a, b) => {
        if (sort === "price") return a.price - b.price;
        if (sort === "duration") return a.duration - b.duration;
        return a.departure.localeCompare(b.departure);
      });
  }, [allFlights, filters, sort]);

  const handleBook = (flight: Flight) => {
    router.push(`/flights/book?id=${flight.id}&from=${from}&to=${to}&departure=${departure}`);
  };

  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-screen">
        {/* Search bar */}
        <div className="bg-secondary py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SearchWidget />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h1 className="font-heading font-bold text-xl text-gray-900">
                {from} → {to}
              </h1>
              <p className="text-sm text-gray-500">
                {filtered.length} flights found {departure && `· ${departure}`}
              </p>
            </div>
            {/* Sort */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Sort by:</span>
              {[
                { key: "price", label: "Price" },
                { key: "duration", label: "Duration" },
                { key: "departure", label: "Departure" },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setSort(key as typeof sort)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${sort === key ? "bg-primary-500 text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-primary-300"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-5">
            {/* Filters sidebar */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <FilterPanel flights={allFlights} filters={filters} setFilters={setFilters} />
            </div>

            {/* Results */}
            <div className="flex-1 space-y-3">
              {filtered.length === 0 ? (
                <div className="text-center py-16">
                  <Plane className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-700 mb-1">No flights found</h3>
                  <p className="text-sm text-gray-400">Try adjusting your filters</p>
                </div>
              ) : (
                filtered.map((flight) => (
                  <FlightCard key={flight.id} flight={flight} onSelect={() => handleBook(flight)} />
                ))
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function FlightSearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>}>
      <FlightSearchContent />
    </Suspense>
  );
}
