import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SearchWidget } from "@/components/home/SearchWidget";

export default function HotelsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-7xl">
            <SearchWidget />
          </div>
        </section>

        <section className="py-10 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="section-title mb-6">Top Hotel Destinations</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[
                { city: "Mumbai", emoji: "🌆", price: "₹2,500" },
                { city: "Delhi", emoji: "🏛️", price: "₹1,800" },
                { city: "Goa", emoji: "🏖️", price: "₹3,200" },
                { city: "Jaipur", emoji: "🏰", price: "₹1,500" },
                { city: "Kerala", emoji: "🌴", price: "₹2,200" },
                { city: "Agra", emoji: "🕌", price: "₹1,200" },
                { city: "Manali", emoji: "🏔️", price: "₹2,800" },
                { city: "Shimla", emoji: "❄️", price: "₹1,900" },
              ].map(({ city, emoji, price }) => (
                <a
                  key={city}
                  href={`/hotels/search?city=${city}`}
                  className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100 p-5 hover:from-orange-50 hover:to-orange-100 border border-gray-100 hover:border-primary-200 transition-all"
                >
                  <div className="text-3xl mb-2">{emoji}</div>
                  <div className="font-heading font-semibold text-gray-900 group-hover:text-primary-700">{city}</div>
                  <div className="text-xs text-gray-500 mt-1">From {price}/night</div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
