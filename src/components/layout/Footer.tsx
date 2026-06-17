import Link from "next/link";

const tabs = ["Popular Flight Routes", "Top Flight Routes", "Popular Train Routes", "Top Train Routes", "Top Hotel Destinations", "Plan Your Trip"];
const routeColumns = [
  ["New Delhi to Goa Flights", "Mumbai to Dubai Flights", "Hyderabad to Purnea Flights", "Abu Dhabi to Gorakhpur Flights"],
  ["Mumbai to Kolkata Flights", "New Delhi to Hyderabad Flights", "Darbhanga to Mumbai Flights", "Kolkata to Dubai Flights"],
  ["New Delhi to Dubai Flights", "Mumbai to Varanasi Flights", "Doha to Gorakhpur Flights", "Mumbai to Bali Flights"],
  ["New Delhi to Kolkata Flights", "Mumbai to Goa Flights", "Bengaluru to Nagpur Flights", "Doha to Patna Flights"],
  ["Bengaluru to Kolkata Flights", "Pune to Lucknow Flights", "Bhubaneswar to Mumbai Flights", "Goa to Hyderabad Flights"],
];
const links = [
  "IRCTC Trains", "Tatkal Railway Reservation", "PNR Status", "Train Running Status", "Train Seat Availability", "Platform Locator",
  "Vande Bharat Express", "IRCTC Cancellation Charges", "Flight Booking", "International Flights", "Student Flight Booking",
  "Armed Forces Flight Booking", "Senior Citizen Flight Booking", "Airlines", "Web Check-in Online", "Flight Status List",
  "Airport Cab Booking", "abhibus", "ConfirmTkt", "Travel Stories", "Visa for Indians", "Siddharth Travels Bank Credit Card", "Responsible Disclosure",
];

const linkMap: Record<string, string> = {
  "IRCTC Trains": "https://www.irctc.co.in",
  "abhibus": "https://www.abhibus.com",
  "ConfirmTkt": "https://www.confirmtkt.com",
  "Flight Booking": "/flights",
  "International Flights": "/flights?international=1",
  "Student Flight Booking": "/offers",
  "Airlines": "/airlines",
  "Web Check-in Online": "/checkin",
  "Flight Status List": "/flights/status",
  "Airport Cab Booking": "/cabs",
  "Travel Stories": "/stories",
  "Visa for Indians": "/visa",
  "Siddharth Travels Bank Credit Card": "/offers/credit-card",
  "Responsible Disclosure": "/security",
};

export function Footer() {
  const buildFlightLink = (route: string) => {
    try {
      const parts = route.replace(/ Flights?$/i, "").split(" to ");
      if (parts.length === 2) return `/flights/search?from=${encodeURIComponent(parts[0].trim())}&to=${encodeURIComponent(parts[1].trim())}`;
    } catch {
      /* fallthrough */
    }
    return "/flights";
  };

  return (
    <footer className="bg-[#f3f4f6] text-gray-600">
      <div className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6">
        <nav className="flex flex-wrap gap-x-8 gap-y-3 border-b border-gray-300" aria-label="Footer sections">
          {tabs.map((tab, index) => (
            <Link key={tab} href={index === 0 ? "/flights" : "/"} className={index === 0 ? "border-b-4 border-[#087bf4] pb-3 text-lg font-semibold text-[#087bf4]" : "pb-3 text-lg font-semibold text-gray-900"}>
              {tab}
            </Link>
          ))}
        </nav>

        <div className="grid gap-8 border-b border-gray-300 py-6 sm:grid-cols-2 lg:grid-cols-5">
          {routeColumns.map((column, index) => (
            <div key={index} className="space-y-3">
              {column.map((route) => (
                <Link key={route} href={buildFlightLink(route)} className="block text-base hover:text-[#087bf4]">{route}</Link>
              ))}
            </div>
          ))}
        </div>

        <div className="py-6">
          <h3 className="mb-4 text-sm font-bold">Important Links</h3>
          <div className="flex flex-wrap gap-x-4 gap-y-3 text-sm">
            {links.map((link) => {
              const href = linkMap[link] ?? `/search?query=${encodeURIComponent(link)}`;
              if (href.startsWith("http")) {
                return (
                  <a key={link} href={href} target="_blank" rel="noreferrer" className="hover:text-[#087bf4]">{link}</a>
                );
              }
              return (
                <Link key={link} href={href} className="hover:text-[#087bf4]">{link}</Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-[#e3e5e8]">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-3 px-4 py-3 text-xs sm:flex-row sm:px-6">
          <p>© 2026 Siddharth Travels. All brands are trademarks of their respective owners.</p>
          <div className="flex flex-wrap items-center gap-3">
            {["Privacy", "Terms of Use", "Careers", "Customer Service", "Advertise with us", "About Us", "Investor Relations", "CSR"].map((item) => (
              <Link key={item} href={`/${item.toLowerCase().replace(/ /g, "-")}`} className="hover:text-gray-900">{item}</Link>
            ))}
          </div>
          <div className="flex gap-4 text-gray-500">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="grid h-6 w-6 place-items-center rounded-full bg-gray-500 text-[11px] font-bold text-white">f</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="grid h-6 w-6 place-items-center rounded-full bg-gray-500 text-[11px] font-bold text-white">X</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="grid h-6 w-6 place-items-center rounded-full bg-gray-500 text-[11px] font-bold text-white">◎</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="grid h-6 w-6 place-items-center rounded-full bg-gray-500 text-[11px] font-bold text-white">in</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="grid h-6 w-6 place-items-center rounded-full bg-gray-500 text-[11px] font-bold text-white">▶</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
