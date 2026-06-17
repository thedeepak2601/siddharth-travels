"use client";
import { useState } from "react";
import { Card, Badge } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Search, Download } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import toast from "react-hot-toast";

const allBookings = Array.from({ length: 20 }, (_, i) => ({
  id: `ST2024${String(i + 1).padStart(4, "0")}`,
  user: ["Priya Sharma", "Rahul Verma", "Anjali Patel", "Vikram Singh", "Kavya Nair"][i % 5],
  type: ["FLIGHT", "HOTEL", "TRAIN", "BUS"][i % 4] as "FLIGHT" | "HOTEL" | "TRAIN" | "BUS",
  route: ["DEL→BOM", "Taj Mumbai", "DEL→JAI", "MUM→PUN"][i % 4],
  amount: [4500, 8500, 850, 450][i % 4],
  status: ["CONFIRMED", "PENDING", "CANCELLED", "COMPLETED"][i % 4] as "CONFIRMED" | "PENDING" | "CANCELLED" | "COMPLETED",
  date: `${2024}-12-${String(i + 1).padStart(2, "0")}`,
  pnr: `PNR${String(100000 + i)}`,
}));

const statusColors = {
  CONFIRMED: "success",
  PENDING: "warning",
  CANCELLED: "error",
  COMPLETED: "info",
} as const;

export default function AdminBookingsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const filtered = allBookings.filter(b => {
    const matchSearch = b.id.toLowerCase().includes(search.toLowerCase()) ||
      b.user.toLowerCase().includes(search.toLowerCase()) ||
      b.pnr.toLowerCase().includes(search.toLowerCase());
    const matchType = filter === "ALL" || b.type === filter;
    return matchSearch && matchType;
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-heading font-bold text-2xl text-gray-900">All Bookings</h1>
        <Button size="sm" variant="outline" onClick={() => toast("Export coming soon!")}>
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      <Card>
        <div className="p-4 border-b border-gray-50 flex flex-col sm:flex-row gap-3">
          <Input
            placeholder="Search by ID, user or PNR..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
            className="sm:max-w-xs"
          />
          <div className="flex gap-2">
            {["ALL", "FLIGHT", "HOTEL", "TRAIN", "BUS"].map(t => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === t ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                {["Booking ID", "Customer", "Type", "Route/Property", "Amount", "Status", "Date", "PNR"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(b => (
                <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-gray-600">{b.id}</td>
                  <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{b.user}</td>
                  <td className="px-4 py-3">
                    <Badge variant={b.type === "FLIGHT" ? "info" : b.type === "HOTEL" ? "info" : b.type === "TRAIN" ? "success" : "orange"}>
                      {b.type}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{b.route}</td>
                  <td className="px-4 py-3 font-semibold text-gray-900">{formatCurrency(b.amount)}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusColors[b.status]}>{b.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{b.date}</td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">{b.pnr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-gray-50 text-xs text-gray-400">
          Showing {filtered.length} of {allBookings.length} bookings
        </div>
      </Card>
    </div>
  );
}
