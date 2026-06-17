"use client";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { generateMockHotels } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";
import { Star, MapPin, Wifi, Car, Waves, Utensils, Heart } from "lucide-react";
import toast from "react-hot-toast";

const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="h-3 w-3" />,
  Parking: <Car className="h-3 w-3" />,
  Pool: <Waves className="h-3 w-3" />,
  Restaurant: <Utensils className="h-3 w-3" />,
};

function HotelCard({ hotel }: { hotel: ReturnType<typeof generateMockHotels>[0] }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [imgSrc, setImgSrc] = useState(hotel.image || "/images/hotel-placeholder.svg");
  const savings = hotel.originalPrice - hotel.pricePerNight;

  return (
    <Card hover className="overflow-hidden transform transition hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative h-52 w-full overflow-hidden bg-gray-100">
        <Image
          src={imgSrc}
          alt={hotel.name}
          fill
          sizes="(max-width: 640px) 100vw, 400px"
          className="object-cover"
          onError={() => setImgSrc('/images/hotel-placeholder.svg')}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <button
          onClick={(e) => { e.preventDefault(); setWishlisted(!wishlisted); toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist!"); }}
          className={`absolute top-3 right-3 h-9 w-9 rounded-full flex items-center justify-center shadow-sm transition-all ${wishlisted ? "bg-red-500 text-white" : "bg-white text-gray-400 hover:text-red-400"}`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? "fill-white" : ""}`} />
        </button>
        <div className="absolute top-3 left-3">
          <Badge variant={hotel.tags.includes("Luxury") ? "warning" : hotel.tags.includes("Budget") ? "success" : "info"}>
            {hotel.category}
          </Badge>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-heading font-semibold text-gray-900 mb-1">{hotel.name}</h3>
        <div className="flex items-center gap-1 text-gray-500 text-xs mb-2">
          <MapPin className="h-3 w-3" />
          <span>{hotel.address}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1 bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded">
            <Star className="h-3 w-3 fill-white" />
            {hotel.rating.toFixed(1)}
          </div>
          <span className="text-xs text-gray-400">({hotel.reviewCount.toLocaleString()} reviews)</span>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-3">
          {hotel.amenities.slice(0, 4).map((a) => (
            <div key={a} className="flex items-center gap-1 text-xs text-gray-500">
              {amenityIcons[a] || null}
              <span>{a}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-50">
          <div>
            <div className="font-heading font-bold text-xl text-gray-900">{formatCurrency(hotel.pricePerNight)}</div>
            <div className="text-xs text-gray-400">per night · <span className="line-through">{formatCurrency(hotel.originalPrice)}</span></div>
            {savings > 0 && <div className="text-xs text-green-600 font-medium">Save {formatCurrency(savings)}</div>}
          </div>
          <Button size="sm">View Rooms</Button>
        </div>
      </div>
    </Card>
  );
}

function HotelSearchContent() {
  const searchParams = useSearchParams();
  const city = searchParams.get("city") || "Mumbai";
  const [sort, setSort] = useState<"price" | "rating">("price");
  const hotels = useMemo(() => {
    const h = generateMockHotels(city);
    return sort === "price" ? [...h].sort((a, b) => a.pricePerNight - b.pricePerNight) : [...h].sort((a, b) => b.rating - a.rating);
  }, [city, sort]);

  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-screen">
        <div className="bg-secondary py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-heading font-bold text-3xl text-white">Hotels in {city}</h1>
                <p className="text-blue-200 text-sm mt-1">{hotels.length} hotels found</p>
              </div>
              <div className="hidden md:flex items-center gap-4">
                <div className="rounded-full bg-white/10 px-3 py-1 text-sm text-white">Check-in: Today</div>
                <div className="rounded-full bg-white/10 px-3 py-1 text-sm text-white">Rooms: 1 · 2 Guests</div>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">{hotels.length} properties</p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Sort:</span>
              {[{ key: "price", label: "Price" }, { key: "rating", label: "Rating" }].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setSort(key as typeof sort)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${sort === key ? "bg-primary-500 text-white" : "bg-white text-gray-600 border border-gray-200"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {hotels.map(hotel => <HotelCard key={hotel.id} hotel={hotel} />)}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function HotelSearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full" /></div>}>
      <HotelSearchContent />
    </Suspense>
  );
}
