import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import {
  LayoutDashboard, Users, Ticket, Plane, Hotel, MapPin,
  Tag, BarChart2, Settings
} from "lucide-react";

const adminLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/bookings", label: "Bookings", icon: Ticket },
  { href: "/admin/flights", label: "Flights", icon: Plane },
  { href: "/admin/hotels", label: "Hotels", icon: Hotel },
  { href: "/admin/packages", label: "Packages", icon: MapPin },
  { href: "/admin/offers", label: "Offers", icon: Tag },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-secondary text-white flex-shrink-0 flex flex-col">
        <div className="p-5 border-b border-white/10">
          <Logo size="md" white />
          <div className="mt-1 text-xs text-blue-300 font-medium">Admin Panel</div>
        </div>
        <nav className="flex-1 p-3 space-y-0.5">
          {adminLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-blue-200 hover:bg-white/10 hover:text-white group transition-all"
            >
              <Icon className="h-4 w-4 text-blue-400 group-hover:text-white" />
              <span className="flex-1">{label}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-bold">A</div>
            <div>
              <div className="text-sm text-white font-medium">Admin User</div>
              <div className="text-xs text-blue-400">admin@siddharth.com</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
