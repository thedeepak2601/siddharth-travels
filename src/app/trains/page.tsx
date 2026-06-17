"use client";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SearchWidget } from "@/components/home/SearchWidget";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { Train, Search, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

function PNRStatus() {
  const [pnr, setPnr] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | { status: string; train: string; from: string; to: string; date: string; passengers: { name: string; status: string }[] }>(null);

  const checkPNR = async () => {
    if (pnr.length !== 10) return toast.error("Enter valid 10-digit PNR");
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setResult({
      status: "CONFIRMED",
      train: "Rajdhani Express (12301)",
      from: "New Delhi", to: "Howrah",
      date: "25 Dec 2024",
      passengers: [
        { name: "Passenger 1", status: "CNF/B1/23" },
        { name: "Passenger 2", status: "CNF/B1/24" },
      ],
    });
    setLoading(false);
  };

  return (
    <Card className="p-6 max-w-lg mx-auto">
      <h3 className="font-heading font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <Search className="h-5 w-5 text-primary-500" />
        Check PNR Status
      </h3>
      <div className="flex gap-3">
        <Input
          placeholder="Enter 10-digit PNR number"
          value={pnr}
          onChange={e => setPnr(e.target.value.replace(/\D/, "").slice(0, 10))}
          className="flex-1"
        />
        <Button loading={loading} onClick={checkPNR}>Check</Button>
      </div>

      {result && (
        <div className="mt-4 p-4 bg-green-50 border border-green-100 rounded-xl">
          <div className="flex items-center gap-2 text-green-700 font-semibold mb-3">
            <CheckCircle className="h-4 w-4" />
            Status: {result.status}
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm mb-3">
            <div><span className="text-gray-500">Train:</span> <strong>{result.train}</strong></div>
            <div><span className="text-gray-500">Date:</span> <strong>{result.date}</strong></div>
            <div><span className="text-gray-500">From:</span> <strong>{result.from}</strong></div>
            <div><span className="text-gray-500">To:</span> <strong>{result.to}</strong></div>
          </div>
          <div className="border-t border-green-200 pt-2">
            {result.passengers.map((p, i) => (
              <div key={i} className="flex justify-between text-sm py-1">
                <span className="text-gray-600">{p.name}</span>
                <span className="font-semibold text-green-700">{p.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}

export default function TrainsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-7xl">
            <SearchWidget />
          </div>
        </section>

        <section className="py-10 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 gap-8">
              <PNRStatus />
              <Card className="p-6">
                <h3 className="font-heading font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Train className="h-5 w-5 text-primary-500" />
                  Live Train Status
                </h3>
                <div className="space-y-3">
                  <Input placeholder="Enter Train Number (e.g. 12301)" />
                  <Input type="date" />
                  <Button className="w-full">Track Train</Button>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
