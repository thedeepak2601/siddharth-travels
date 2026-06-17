import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SearchWidget } from "@/components/home/SearchWidget";

export default function BusesPage() {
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
            <h2 className="section-title mb-6">Popular Bus Routes</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                { from: "Mumbai", to: "Pune", price: "₹299" },
                { from: "Delhi", to: "Jaipur", price: "₹450" },
                { from: "Bangalore", to: "Mysore", price: "₹250" },
                { from: "Chennai", to: "Pondicherry", price: "₹350" },
                { from: "Hyderabad", to: "Vijayawada", price: "₹500" },
                { from: "Ahmedabad", to: "Surat", price: "₹380" },
              ].map(route => (
                <a key={`${route.from}-${route.to}`}
                  href={`/buses/search?from=${route.from}&to=${route.to}`}
                  className="flex justify-between p-4 bg-gray-50 hover:bg-orange-50 border border-gray-100 hover:border-primary-200 rounded-xl transition-all"
                >
                  <span className="text-sm font-semibold text-gray-800">{route.from} → {route.to}</span>
                  <span className="text-sm font-bold text-primary-600">{route.price}</span>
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
