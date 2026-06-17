import { Badge, Card } from "@/components/ui/Card";
import { Plane, Plus, TrendingUp } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const flights = [
  { route: "Delhi to Mumbai", airline: "IndiGo", bookings: 342, revenue: 1540000, status: "Active" },
  { route: "Bengaluru to Goa", airline: "Akasa Air", bookings: 188, revenue: 692000, status: "Active" },
  { route: "Patna to Delhi", airline: "Air India", bookings: 127, revenue: 521000, status: "Review" },
  { route: "Hyderabad to Chennai", airline: "SpiceJet", bookings: 96, revenue: 318000, status: "Active" },
];

export default function AdminFlightsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900">Flights</h1>
          <p className="text-sm text-gray-500">Manage flight inventory, routes, and fare performance.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-600">
          <Plus className="h-4 w-4" />
          Add Route
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Total Routes", "48", Plane],
          ["Bookings Today", "219", TrendingUp],
          ["Revenue", "₹18.7L", TrendingUp],
        ].map(([label, value, Icon]) => (
          <Card key={label as string} className="p-5">
            <Icon className="h-8 w-8 text-[#087bf4]" />
            <div className="mt-3 text-2xl font-bold text-gray-900">{value as string}</div>
            <div className="text-sm text-gray-500">{label as string}</div>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs font-semibold uppercase text-gray-500">
            <tr>
              {["Route", "Airline", "Bookings", "Revenue", "Status"].map((head) => (
                <th key={head} className="px-5 py-3">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {flights.map((flight) => (
              <tr key={flight.route} className="hover:bg-gray-50">
                <td className="px-5 py-4 font-semibold text-gray-900">{flight.route}</td>
                <td className="px-5 py-4 text-gray-600">{flight.airline}</td>
                <td className="px-5 py-4 text-gray-600">{flight.bookings}</td>
                <td className="px-5 py-4 font-semibold text-gray-900">{formatCurrency(flight.revenue)}</td>
                <td className="px-5 py-4"><Badge variant={flight.status === "Active" ? "success" : "warning"}>{flight.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
