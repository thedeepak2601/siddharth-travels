import { Badge, Card } from "@/components/ui/Card";
import { MapPin, Plus } from "lucide-react";

const packages = [
  { title: "Golden Triangle Escape", days: "5D/4N", bookings: 42, price: "₹18,999", status: "Active" },
  { title: "Goa Beach Weekend", days: "3D/2N", bookings: 76, price: "₹9,499", status: "Active" },
  { title: "Kashmir Valley Tour", days: "6D/5N", bookings: 28, price: "₹24,999", status: "Draft" },
  { title: "Kerala Backwaters", days: "5D/4N", bookings: 35, price: "₹21,499", status: "Active" },
];

export default function AdminPackagesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900">Packages</h1>
          <p className="text-sm text-gray-500">Curate holiday packages and featured destination deals.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-600">
          <Plus className="h-4 w-4" />
          New Package
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {packages.map((item) => (
          <Card key={item.title} className="p-5">
            <MapPin className="h-8 w-8 text-[#087bf4]" />
            <h2 className="mt-4 font-heading text-lg font-bold text-gray-900">{item.title}</h2>
            <p className="mt-1 text-sm text-gray-500">{item.days} · {item.bookings} bookings</p>
            <div className="mt-5 flex items-center justify-between">
              <span className="text-xl font-bold text-gray-900">{item.price}</span>
              <Badge variant={item.status === "Active" ? "success" : "default"}>{item.status}</Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
