import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Card";
import { Users, Ticket, TrendingUp, DollarSign, Plane, Train, Bus, Hotel, ArrowUp, ArrowDown } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const stats = [
  { label: "Total Revenue", value: "₹12,45,890", change: "+18.5%", up: true, icon: DollarSign, color: "bg-green-100 text-green-600" },
  { label: "Total Bookings", value: "3,247", change: "+12.3%", up: true, icon: Ticket, color: "bg-blue-100 text-blue-600" },
  { label: "Active Users", value: "18,930", change: "+8.7%", up: true, icon: Users, color: "bg-purple-100 text-purple-600" },
  { label: "Cancellations", value: "142", change: "-5.2%", up: false, icon: TrendingUp, color: "bg-red-100 text-red-600" },
];

const bookingsByType = [
  { type: "Flights", count: 1420, revenue: 6200000, icon: Plane, color: "bg-blue-500" },
  { type: "Hotels", count: 890, revenue: 4100000, icon: Hotel, color: "bg-purple-500" },
  { type: "Trains", count: 650, revenue: 1200000, icon: Train, color: "bg-green-500" },
  { type: "Buses", count: 287, revenue: 540000, icon: Bus, color: "bg-orange-500" },
];

const recentBookings = [
  { id: "ST2024001", user: "Priya Sharma", type: "FLIGHT", route: "DEL→BOM", amount: 4500, status: "CONFIRMED" },
  { id: "ST2024002", user: "Rahul Verma", type: "HOTEL", route: "Taj Mumbai", amount: 8500, status: "CONFIRMED" },
  { id: "ST2024003", user: "Anjali Patel", type: "TRAIN", route: "DEL→JAI", amount: 850, status: "PENDING" },
  { id: "ST2024004", user: "Vikram Singh", type: "BUS", route: "BOM→PNE", amount: 450, status: "CONFIRMED" },
  { id: "ST2024005", user: "Kavya Nair", type: "FLIGHT", route: "BLR→GOI", amount: 3200, status: "CANCELLED" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 text-sm">Welcome back, Admin!</p>
        </div>
        <div className="text-sm text-gray-400">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, change, up, icon: Icon, color }) => (
          <Card key={label} className="p-5">
            <div className="flex items-start justify-between">
              <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${up ? "text-green-600" : "text-red-600"}`}>
                {up ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                {change}
              </div>
            </div>
            <div className="mt-3">
              <div className="font-heading font-bold text-xl text-gray-900">{value}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Bookings by type */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {bookingsByType.map(({ type, count, revenue, icon: Icon, color }) => (
          <Card key={type} className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className={`h-9 w-9 rounded-lg ${color} text-white flex items-center justify-center`}>
                <Icon className="h-4 w-4" />
              </div>
              <span className="font-medium text-gray-700">{type}</span>
            </div>
            <div className="font-heading font-bold text-xl text-gray-900">{count.toLocaleString()}</div>
            <div className="text-xs text-gray-400">bookings · {formatCurrency(revenue)}</div>
            <div className="mt-2 h-1.5 bg-gray-100 rounded-full">
              <div className={`h-full rounded-full ${color}`} style={{ width: `${(count / 1500) * 100}%` }} />
            </div>
          </Card>
        ))}
      </div>

      {/* Recent bookings table */}
      <Card>
        <div className="p-5 border-b border-gray-50 flex items-center justify-between">
          <h2 className="font-heading font-semibold text-gray-900">Recent Bookings</h2>
          <a href="/admin/bookings" className="text-sm text-primary-600 font-medium hover:text-primary-700">View All</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                {["Booking ID", "Customer", "Type", "Route", "Amount", "Status"].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentBookings.map(({ id, user, type, route, amount, status }) => (
                <tr key={id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 font-mono text-xs text-gray-600">{id}</td>
                  <td className="px-5 py-3 font-medium text-gray-900">{user}</td>
                  <td className="px-5 py-3">
                    <Badge variant={type === "FLIGHT" ? "info" : type === "HOTEL" ? "info" : type === "TRAIN" ? "success" : "orange"}>
                      {type}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-gray-600">{route}</td>
                  <td className="px-5 py-3 font-semibold text-gray-900">{formatCurrency(amount)}</td>
                  <td className="px-5 py-3">
                    <Badge variant={status === "CONFIRMED" ? "success" : status === "PENDING" ? "warning" : "error"}>
                      {status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
