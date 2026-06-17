"use client";
import { Header } from "@/components/layout/Header";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Ticket, Wallet, Heart, Users, LifeBuoy, ChevronRight } from "lucide-react";
import { useAuthStore } from "@/store/index";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { href: "/dashboard",           label: "Overview",       icon: User     },
  { href: "/dashboard/bookings",  label: "My Bookings",   icon: Ticket   },
  { href: "/dashboard/profile",   label: "Profile",       icon: User     },
  { href: "/dashboard/wallet",    label: "Wallet",        icon: Wallet   },
  { href: "/dashboard/travelers", label: "Saved Travelers",icon: Users   },
  { href: "/dashboard/wishlist",  label: "Wishlist",      icon: Heart    },
  { href: "/dashboard/support",   label: "Support",       icon: LifeBuoy },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuthStore();
  const pathname = usePathname();
  const initials = user?.name?.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase() ?? "U";

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex gap-6">
            <aside className="hidden w-64 shrink-0 md:block">
              <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
                <div className="bg-[#1e3a5f] p-5">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-orange-500 text-xl font-bold text-white">{initials}</div>
                  <div className="mt-2 font-semibold text-white">{user?.name ?? "Guest"}</div>
                  <div className="text-sm text-blue-200 truncate">{user?.email ?? user?.phone ?? ""}</div>
                  <div className="mt-3 flex gap-3">
                    <div className="flex-1 rounded-lg bg-white/10 px-3 py-2 text-center">
                      <div className="text-sm font-bold text-white">₹{user?.walletBalance?.toLocaleString() ?? "0"}</div>
                      <div className="text-[10px] text-blue-200">Wallet</div>
                    </div>
                    <div className="flex-1 rounded-lg bg-white/10 px-3 py-2 text-center">
                      <div className="text-sm font-bold text-white">{user?.rewardPoints?.toLocaleString() ?? "0"}</div>
                      <div className="text-[10px] text-blue-200">Points</div>
                    </div>
                  </div>
                </div>
                <nav className="p-2">
                  {sidebarLinks.map(({ href, label, icon: Icon }) => (
                    <Link key={href} href={href}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-700 transition-all hover:bg-orange-50 hover:text-orange-600",
                        pathname === href && "bg-orange-50 font-semibold text-orange-600"
                      )}>
                      <Icon className={cn("h-4 w-4", pathname === href ? "text-orange-500" : "text-gray-400")} />
                      <span className="flex-1">{label}</span>
                      <ChevronRight className="h-3.5 w-3.5 text-gray-300" />
                    </Link>
                  ))}
                </nav>
              </div>
            </aside>
            <div className="min-w-0 flex-1">{children}</div>
          </div>
        </div>
      </main>
    </>
  );
}
