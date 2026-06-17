"use client";
import { useState } from "react";
import { Card, Badge } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Search, UserCheck, UserX } from "lucide-react";

const users = Array.from({ length: 10 }, (_, i) => ({
  id: `USR${1001 + i}`,
  name: ["Priya Sharma", "Rahul Verma", "Anjali Patel", "Vikram Singh", "Kavya Nair", "Arjun Kumar", "Sneha Reddy", "Rohan Gupta", "Meera Iyer", "Suresh Mehta"][i],
  email: `user${i + 1}@example.com`,
  phone: `9${String(876543210 + i)}`,
  bookings: Math.floor(Math.random() * 15) + 1,
  status: i % 7 === 0 ? "INACTIVE" : "ACTIVE",
  joinDate: `${2024 - (i % 2)}-${String((i % 12) + 1).padStart(2, "0")}-${String((i % 28) + 1).padStart(2, "0")}`,
}));

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-heading font-bold text-2xl text-gray-900">User Management</h1>
        <div className="text-sm text-gray-500">{filtered.length} users</div>
      </div>

      <Card>
        <div className="p-4 border-b border-gray-50">
          <Input
            placeholder="Search users by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
            className="max-w-sm"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                {["User", "Contact", "Bookings", "Status", "Joined", "Actions"].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(user => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {user.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="text-xs text-gray-400">{user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-gray-600">
                    <div>{user.email}</div>
                    <div className="text-xs text-gray-400">{user.phone}</div>
                  </td>
                  <td className="px-5 py-3 font-semibold text-gray-900">{user.bookings}</td>
                  <td className="px-5 py-3">
                    <Badge variant={user.status === "ACTIVE" ? "success" : "error"}>{user.status}</Badge>
                  </td>
                  <td className="px-5 py-3 text-gray-500">{user.joinDate}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-gray-400 hover:text-green-600 transition-colors">
                        <UserCheck className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-red-600 transition-colors">
                        <UserX className="h-4 w-4" />
                      </button>
                    </div>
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
