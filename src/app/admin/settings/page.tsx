import { Card } from "@/components/ui/Card";
import { Bell, Globe2, ShieldCheck } from "lucide-react";

const settings = [
  { title: "Booking notifications", copy: "Send email alerts for new bookings and cancellations.", enabled: true, icon: Bell },
  { title: "International search", copy: "Allow users to search and book international flights.", enabled: true, icon: Globe2 },
  { title: "Admin approval", copy: "Require approval before publishing new offers.", enabled: false, icon: ShieldCheck },
];

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500">Configure platform preferences and operational defaults.</p>
      </div>

      <Card className="divide-y divide-gray-100">
        {settings.map(({ title, copy, enabled, icon: Icon }) => (
          <div key={title} className="flex items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eef7ff] text-[#087bf4]">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-semibold text-gray-900">{title}</h2>
                <p className="text-sm text-gray-500">{copy}</p>
              </div>
            </div>
            <span className={`relative h-7 w-12 rounded-full ${enabled ? "bg-primary-500" : "bg-gray-300"}`}>
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${enabled ? "left-6" : "left-1"}`} />
            </span>
          </div>
        ))}
      </Card>
    </div>
  );
}
