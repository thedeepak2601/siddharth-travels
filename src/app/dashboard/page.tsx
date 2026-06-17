import { Card, Badge } from "@/components/ui/Card";
import { Ticket, Wallet, Gift, Plane, Train, Hotel, Clock, CheckCircle, XCircle } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const stats = [
  { label: "Total Bookings", value: "12", icon: Ticket, color: "bg-blue-100 text-blue-600" },
  { label: "Wallet Balance", value: "₹2,450", icon: Wallet, color: "bg-green-100 text-green-600" },
  { label: "Reward Points", value: "1,250", icon: Gift, color: "bg-orange-100 text-orange-600" },
];

const recentBookings = [
  { id: "ST001", type: "FLIGHT", from: "DEL", to: "BOM", date: "15 Dec 2024", status: "CONFIRMED", amount: 4500, icon: Plane },
  { id: "ST002", type: "HOTEL", name: "Taj Hotel Mumbai", date: "20 Dec 2024", status: "CONFIRMED", amount: 8500, icon: Hotel },
  { id: "ST003", type: "TRAIN", from: "Delhi", to: "Jaipur", date: "25 Dec 2024", status: "PENDING", amount: 850, icon: Train },
];

const statusConfig = {
  CONFIRMED: { label: "Confirmed", variant: "success" as const, icon: CheckCircle },
  PENDING: { label: "Pending", variant: "warning" as const, icon: Clock },
  CANCELLED: { label: "Cancelled", variant: "error" as const, icon: XCircle },
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-bold text-2xl text-gray-900">Welcome back! 👋</h1>
        <p className="text-gray-500 text-sm mt-1">Here&apos;s your travel summary</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="p-5">
            <div className="flex items-center gap-4">
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <div className="font-heading font-bold text-xl text-gray-900">{value}</div>
                <div className="text-sm text-gray-500">{label}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Bookings */}
      <Card>
        <div className="p-5 border-b border-gray-50">
          <h2 className="font-heading font-semibold text-gray-900">Recent Bookings</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {recentBookings.map(({ id, type, from, to, name, date, status, amount, icon: Icon }) => {
            const statusInfo = statusConfig[status as keyof typeof statusConfig];
            return (
              <div key={id} className="flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${type === "FLIGHT" ? "bg-blue-100 text-blue-600" : type === "HOTEL" ? "bg-purple-100 text-purple-600" : "bg-green-100 text-green-600"}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 text-sm">
                    {from && to ? `${from} → ${to}` : name}
                  </div>
                  <div className="text-xs text-gray-400">{id} · {date}</div>
                </div>
                <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                <div className="text-sm font-semibold text-gray-900 ml-2">{formatCurrency(amount)}</div>
              </div>
            );
          })}
        </div>
        <div className="p-4 border-t border-gray-50 text-center">
          <a href="/dashboard/bookings" className="text-sm text-primary-600 font-medium hover:text-primary-700">
            View All Bookings →
          </a>
        </div>
      </Card>
    </div>
  );
}
