import { Card } from "@/components/ui/Card";
import { BarChart2, TrendingUp, Users, WalletCards } from "lucide-react";

const metrics = [
  { label: "Conversion Rate", value: "8.4%", change: "+1.2%", icon: TrendingUp },
  { label: "Monthly Visitors", value: "2.1M", change: "+14%", icon: Users },
  { label: "Avg. Order Value", value: "₹4,820", change: "+6%", icon: WalletCards },
  { label: "Refund Rate", value: "2.3%", change: "-0.4%", icon: BarChart2 },
];

const channels = [
  ["Organic Search", "42%"],
  ["Paid Campaigns", "28%"],
  ["Referral", "17%"],
  ["Direct", "13%"],
];

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-sm text-gray-500">Track bookings, traffic sources, and revenue trends.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, change, icon: Icon }) => (
          <Card key={label} className="p-5">
            <div className="flex items-start justify-between">
              <Icon className="h-8 w-8 text-[#087bf4]" />
              <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">{change}</span>
            </div>
            <div className="mt-4 text-2xl font-bold text-gray-900">{value}</div>
            <div className="text-sm text-gray-500">{label}</div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h2 className="font-heading text-lg font-bold text-gray-900">Traffic Channels</h2>
        <div className="mt-5 space-y-4">
          {channels.map(([name, value]) => (
            <div key={name}>
              <div className="mb-1 flex justify-between text-sm font-medium text-gray-700">
                <span>{name}</span>
                <span>{value}</span>
              </div>
              <div className="h-2 rounded-full bg-gray-100">
                <div className="h-full rounded-full bg-[#087bf4]" style={{ width: value }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
