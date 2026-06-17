import { Badge, Card } from "@/components/ui/Card";
import { Hotel, Plus, Star } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const hotels = [
  { name: "Park Inn by Radisson", city: "New Delhi", rooms: 84, revenue: 477900, rating: "4.2", status: "Live" },
  { name: "Bloomrooms Janpath", city: "New Delhi", rooms: 52, revenue: 318500, rating: "4.5", status: "Live" },
  { name: "Sarovar Portico", city: "Mumbai", rooms: 61, revenue: 389200, rating: "4.1", status: "Live" },
  { name: "Deventure Sarovar", city: "Bengaluru", rooms: 45, revenue: 259600, rating: "4.0", status: "Draft" },
];

export default function AdminHotelsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900">Hotels</h1>
          <p className="text-sm text-gray-500">Review partner properties, availability, and bookings.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-600">
          <Plus className="h-4 w-4" />
          Add Hotel
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5"><Hotel className="h-8 w-8 text-[#087bf4]" /><div className="mt-3 text-2xl font-bold">126</div><div className="text-sm text-gray-500">Partner Hotels</div></Card>
        <Card className="p-5"><Star className="h-8 w-8 text-[#f59e0b]" /><div className="mt-3 text-2xl font-bold">4.3</div><div className="text-sm text-gray-500">Average Rating</div></Card>
        <Card className="p-5"><Hotel className="h-8 w-8 text-green-600" /><div className="mt-3 text-2xl font-bold">78%</div><div className="text-sm text-gray-500">Occupancy</div></Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {hotels.map((hotel) => (
          <Card key={hotel.name} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-heading text-lg font-bold text-gray-900">{hotel.name}</h2>
                <p className="text-sm text-gray-500">{hotel.city} · {hotel.rooms} rooms</p>
              </div>
              <Badge variant={hotel.status === "Live" ? "success" : "default"}>{hotel.status}</Badge>
            </div>
            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="font-semibold text-gray-700">Rating {hotel.rating}</span>
              <span className="text-lg font-bold text-gray-900">{formatCurrency(hotel.revenue)}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
