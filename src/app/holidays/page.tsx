import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MapPin, Clock, Star } from "lucide-react";

const packages = [
  {
    id: 1, name: "Kerala Backwaters", duration: "5N/6D", type: "DOMESTIC",
    price: 25000, originalPrice: 32000, places: ["Munnar", "Alleppey", "Kovalam"],
    rating: 4.8, reviews: 245, emoji: "🌴",
    highlights: ["Houseboat stay", "Tea garden visit", "Ayurveda spa"],
  },
  {
    id: 2, name: "Rajasthan Royal Tour", duration: "7N/8D", type: "DOMESTIC",
    price: 35000, originalPrice: 42000, places: ["Jaipur", "Udaipur", "Jodhpur", "Jaisalmer"],
    rating: 4.9, reviews: 382, emoji: "🏰",
    highlights: ["Desert safari", "Heritage hotels", "Camel ride"],
  },
  {
    id: 3, name: "Bali Paradise", duration: "6N/7D", type: "INTERNATIONAL",
    price: 65000, originalPrice: 85000, places: ["Ubud", "Seminyak", "Kuta"],
    rating: 4.7, reviews: 519, emoji: "🏝️",
    highlights: ["Temple visits", "Rice terraces", "Spa treatments"],
  },
  {
    id: 4, name: "Himachal Adventure", duration: "5N/6D", type: "DOMESTIC",
    price: 22000, originalPrice: 28000, places: ["Manali", "Shimla", "Kasol"],
    rating: 4.6, reviews: 178, emoji: "🏔️",
    highlights: ["Paragliding", "River rafting", "Camping"],
  },
  {
    id: 5, name: "Singapore & Malaysia", duration: "7N/8D", type: "INTERNATIONAL",
    price: 72000, originalPrice: 95000, places: ["Singapore", "Kuala Lumpur", "Langkawi"],
    rating: 4.8, reviews: 421, emoji: "🌆",
    highlights: ["Marina Bay Sands", "Universal Studios", "Petronas Towers"],
  },
  {
    id: 6, name: "Goa Beach Holiday", duration: "3N/4D", type: "DOMESTIC",
    price: 15000, originalPrice: 20000, places: ["North Goa", "South Goa"],
    rating: 4.5, reviews: 663, emoji: "🏖️",
    highlights: ["Water sports", "Beach shacks", "Nightlife"],
  },
];

export default function HolidaysPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-hero-gradient py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="font-heading font-bold text-3xl md:text-5xl text-white mb-3">
              Holiday Packages 🌍
            </h1>
            <p className="text-blue-200 text-lg max-w-xl mx-auto">
              Carefully curated holiday packages for unforgettable experiences
            </p>
          </div>
        </section>

        {/* Filter tabs */}
        <section className="bg-white border-b border-gray-100 sticky top-16 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex gap-3">
            {["All", "Domestic", "International", "Budget", "Luxury"].map(tab => (
              <button key={tab} className="px-4 py-1.5 rounded-full text-sm font-medium text-gray-600 hover:bg-orange-50 hover:text-primary-600 transition-colors first:bg-primary-500 first:text-white">
                {tab}
              </button>
            ))}
          </div>
        </section>

        {/* Packages grid */}
        <section className="py-10 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map(pkg => (
                <Card key={pkg.id} hover className="overflow-hidden">
                  {/* Image area */}
                  <div className="relative h-44 bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
                    <span className="text-6xl">{pkg.emoji}</span>
                    <div className="absolute top-3 left-3">
                      <Badge variant={pkg.type === "DOMESTIC" ? "info" : "orange"}>{pkg.type}</Badge>
                    </div>
                    <div className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded-lg">
                      {Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}% OFF
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-heading font-bold text-lg text-gray-900 mb-1">{pkg.name}</h3>

                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {pkg.places.slice(0, 3).map(p => (
                        <span key={p} className="flex items-center gap-1 text-xs text-gray-500">
                          <MapPin className="h-3 w-3" />{p}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center gap-1"><Clock className="h-4 w-4" />{pkg.duration}</div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                        {pkg.rating} ({pkg.reviews})
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {pkg.highlights.map(h => (
                        <span key={h} className="text-xs bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full">{h}</span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-heading font-bold text-xl text-gray-900">
                          ₹{pkg.price.toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-400 line-through">₹{pkg.originalPrice.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">per person</div>
                      </div>
                      <Button size="sm">View Package</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
