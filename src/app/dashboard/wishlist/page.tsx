"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Heart, Trash2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import toast from "react-hot-toast";

const initWishlist = [
  { id: "1", type: "HOTEL", name: "Taj Hotel Goa", subtitle: "5 Star · Goa", price: 8500, emoji: "🏨" },
  { id: "2", type: "HOTEL", name: "The Oberoi Mumbai", subtitle: "5 Star · Mumbai", price: 12000, emoji: "🏨" },
  { id: "3", type: "FLIGHT", name: "Delhi → Goa", subtitle: "IndiGo · Economy · Non Stop", price: 3499, emoji: "✈️" },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(initWishlist);

  const remove = (id: string) => {
    setWishlist(prev => prev.filter(w => w.id !== id));
    toast.success("Removed from wishlist");
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-heading font-bold text-2xl text-gray-900">My Wishlist</h1>
        <span className="text-sm text-gray-500">{wishlist.length} items saved</span>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-700 mb-1">Your wishlist is empty</h3>
          <p className="text-sm text-gray-400 mb-4">Save hotels and flights you love to book later</p>
          <Button size="sm" onClick={() => window.location.href = "/"}>Explore Deals</Button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {wishlist.map(({ id, type, name, subtitle, price, emoji }) => (
            <Card key={id} className="p-5">
              <div className="flex items-start gap-3">
                <div className="text-3xl">{emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{name}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{subtitle}</div>
                    </div>
                    <button onClick={() => remove(id)} className="text-gray-300 hover:text-red-500 transition-colors flex-shrink-0">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div>
                      <div className="font-heading font-bold text-gray-900">{formatCurrency(price)}</div>
                      <div className="text-xs text-gray-400">{type === "HOTEL" ? "per night" : "per person"}</div>
                    </div>
                    <Button size="sm" variant="outline">Book Now</Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
