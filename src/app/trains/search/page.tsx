"use client";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { generateMockTrains } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";
import { Train, Clock } from "lucide-react";

function TrainCard({ train }: { train: ReturnType<typeof generateMockTrains>[0] }) {
  const [selectedClass, setSelectedClass] = useState(train.classes[0]);

  return (
    <Card className="overflow-hidden hover:border-primary-200 transition-all">
      <div className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-9 w-9 rounded-lg bg-blue-50 flex items-center justify-center">
                <Train className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="font-heading font-semibold text-gray-900">{train.name}</div>
                <div className="text-xs text-gray-400">#{train.number}</div>
              </div>
              <Badge variant="info" className="ml-auto text-xs">
                Runs: {train.runsOn.join(", ")}
              </Badge>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="font-heading font-bold text-xl text-gray-900">{train.departure}</div>
                <div className="text-xs text-gray-500">{train.from.slice(0, 3).toUpperCase()}</div>
              </div>
              <div className="flex-1 flex flex-col items-center">
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <Clock className="h-3 w-3" /> {train.duration}
                </div>
                <div className="w-full h-px bg-gray-200 my-1" />
              </div>
              <div className="text-center">
                <div className="font-heading font-bold text-xl text-gray-900">{train.arrival}</div>
                <div className="text-xs text-gray-500">{train.to.slice(0, 3).toUpperCase()}</div>
              </div>
            </div>

            {/* Class selector */}
            <div className="flex flex-wrap gap-2 mt-3">
              {train.classes.map((cls) => (
                <button
                  key={cls.name}
                  onClick={() => setSelectedClass(cls)}
                  className={`flex flex-col items-center px-3 py-2 rounded-lg border text-xs font-medium transition-all ${selectedClass.name === cls.name ? "border-primary-500 bg-orange-50 text-primary-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}
                >
                  <span className="font-bold">{cls.name}</span>
                  <span className={`text-xs font-semibold mt-0.5 ${cls.available > 0 ? "text-green-600" : "text-red-500"}`}>
                    {cls.available > 0 ? `${cls.available} Avail` : "WL"}
                  </span>
                  <span className="text-gray-500">{formatCurrency(cls.price)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-end justify-between gap-3">
            <div className="text-right">
              <div className="font-heading font-bold text-xl text-gray-900">{formatCurrency(selectedClass.price)}</div>
              <div className="text-xs text-gray-400">per person</div>
            </div>
            <Button size="sm">Book Now</Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

function TrainSearchContent() {
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "Delhi";
  const to = searchParams.get("to") || "Mumbai";
  const trains = useMemo(() => generateMockTrains(from, to), [from, to]);

  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-screen">
        <div className="bg-secondary py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h1 className="font-heading font-bold text-xl text-white mb-1">
              Trains: {from} → {to}
            </h1>
            <p className="text-blue-200 text-sm">{trains.length} trains available</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-4">
          {trains.map((train) => (
            <TrainCard key={train.id} train={train} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function TrainSearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>}>
      <TrainSearchContent />
    </Suspense>
  );
}
