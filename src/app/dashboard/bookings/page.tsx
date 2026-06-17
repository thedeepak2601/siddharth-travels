"use client";
import { useState } from "react";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Plane, Train, Bus, Hotel, Download, Eye } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import toast from "react-hot-toast";

const bookings = [
  { id: "ST20241201", type: "FLIGHT", title: "Delhi → Mumbai", sub: "IndiGo 6E-201 · Economy", date: "2024-12-15", amount: 4500, status: "CONFIRMED", pnr: "ABC123" },
  { id: "ST20241115", type: "HOTEL", title: "Taj Hotel Mumbai", sub: "1 Night · Deluxe Room", date: "2024-12-20", amount: 8500, status: "CONFIRMED", pnr: "HTL456" },
  { id: "ST20241101", type: "TRAIN", title: "Delhi → Jaipur", sub: "Shatabdi Express · 2A", date: "2024-12-25", amount: 850, status: "PENDING", pnr: "PNR789" },
  { id: "ST20241050", type: "BUS", title: "Mumbai → Pune", sub: "VRL Travels · Volvo Sleeper", date: "2024-11-10", amount: 450, status: "COMPLETED", pnr: "BUS012" },
  { id: "ST20240920", type: "FLIGHT", title: "Bangalore → Goa", sub: "SpiceJet SG-1234 · Economy", date: "2024-10-05", amount: 3200, status: "CANCELLED", pnr: "XYZ345" },
];

const icons = { FLIGHT: Plane, TRAIN: Train, BUS: Bus, HOTEL: Hotel };
const statusColors = { CONFIRMED: "success", PENDING: "warning", COMPLETED: "info", CANCELLED: "error" } as const;

const tabs = ["All", "Flights", "Hotels", "Trains", "Buses"];

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = bookings.filter(b =>
    activeTab === "All" || b.type === activeTab.toUpperCase().replace("S", "").replace("TRAIN", "TRAIN").replace("FLIGHTSS", "FLIGHT")
  );

  return (
    <div className="space-y-5">
      <h1 className="font-heading font-bold text-2xl text-gray-900">My Bookings</h1>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab ? "bg-primary-500 text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-primary-300"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Bookings list */}
      <div className="space-y-3">
        {filtered.map(booking => {
          const Icon = icons[booking.type as keyof typeof icons];
          return (
            <Card key={booking.id} className="p-5">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 ${booking.type === "FLIGHT" ? "bg-blue-100 text-blue-600" : booking.type === "HOTEL" ? "bg-purple-100 text-purple-600" : booking.type === "TRAIN" ? "bg-green-100 text-green-600" : "bg-orange-100 text-orange-600"}`}>
                  <Icon className="h-5 w-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start gap-2 mb-1">
                    <h3 className="font-heading font-semibold text-gray-900">{booking.title}</h3>
                    <Badge variant={statusColors[booking.status as keyof typeof statusColors]}>{booking.status}</Badge>
                  </div>
                  <div className="text-sm text-gray-500">{booking.sub}</div>
                  <div className="flex flex-wrap gap-4 mt-2 text-xs text-gray-400">
                    <span>Booking ID: <strong className="text-gray-700">{booking.id}</strong></span>
                    <span>PNR: <strong className="text-gray-700">{booking.pnr}</strong></span>
                    <span>Date: <strong className="text-gray-700">{booking.date}</strong></span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="font-heading font-bold text-gray-900">{formatCurrency(booking.amount)}</div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => toast("View details coming soon!")}>
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => toast("Download ticket coming soon!")}>
                      <Download className="h-3.5 w-3.5" />
                      Ticket
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
