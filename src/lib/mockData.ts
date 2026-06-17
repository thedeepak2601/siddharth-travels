export interface Flight {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: number; // minutes
  price: number;
  originalPrice: number;
  stops: number;
  stopCities?: string[];
  seatsLeft: number;
  class: string;
  refundable: boolean;
  baggage: string;
}

const airlines = [
  { name: "IndiGo", code: "6E" },
  { name: "Air India", code: "AI" },
  { name: "SpiceJet", code: "SG" },
  { name: "Vistara", code: "UK" },
  { name: "Go First", code: "G8" },
  { name: "AirAsia India", code: "I5" },
];

function randomTime(baseHour: number) {
  const hour = (baseHour + Math.floor(Math.random() * 6)) % 24;
  const min = [0, 15, 30, 45][Math.floor(Math.random() * 4)];
  return `${String(hour).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
}

function addMinutes(time: string, minutes: number) {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + minutes;
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

export function generateMockFlights(from: string, to: string, date: string): Flight[] {
  void date;
  return Array.from({ length: 12 }, (_, i) => {
    const airline = airlines[i % airlines.length];
    const duration = 90 + Math.floor(Math.random() * 120);
    const basePrice = 2500 + Math.floor(Math.random() * 5000);
    const dep = randomTime(6 + i);
    const stops = i % 4 === 3 ? 1 : 0;

    return {
      id: `${airline.code}${1001 + i}`,
      airline: airline.name,
      airlineCode: airline.code,
      flightNumber: `${airline.code}${1001 + i}`,
      from,
      to,
      departure: dep,
      arrival: addMinutes(dep, duration + (stops ? 90 : 0)),
      duration,
      price: basePrice,
      originalPrice: Math.floor(basePrice * 1.15),
      stops,
      stopCities: stops ? ["DEL"] : [],
      seatsLeft: 1 + Math.floor(Math.random() * 9),
      class: "Economy",
      refundable: i % 3 === 0,
      baggage: "15 kg",
    };
  });
}

export interface Train {
  id: string;
  name: string;
  number: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  runsOn: string[];
  classes: { name: string; available: number; price: number }[];
}

export function generateMockTrains(from: string, to: string): Train[] {
  const trains = [
    { name: "Rajdhani Express", prefix: "RJD" },
    { name: "Shatabdi Express", prefix: "SBD" },
    { name: "Duronto Express", prefix: "DRT" },
    { name: "Vande Bharat Express", prefix: "VBE" },
    { name: "Garib Rath Express", prefix: "GRR" },
    { name: "Humsafar Express", prefix: "HSF" },
  ];

  return trains.map((t, i) => ({
    id: `${t.prefix}${12001 + i}`,
    name: t.name,
    number: `${12001 + i}`,
    from,
    to,
    departure: randomTime(5 + i * 3),
    arrival: randomTime(15 + i),
    duration: `${8 + i}h ${30 + i * 5}m`,
    runsOn: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].slice(0, 5 + i % 3),
    classes: [
      { name: "SL", available: 120, price: 350 + i * 50 },
      { name: "3A", available: 45, price: 850 + i * 80 },
      { name: "2A", available: 20, price: 1400 + i * 100 },
      { name: "1A", available: 8, price: 2400 + i * 200 },
    ],
  }));
}

export interface Bus {
  id: string;
  operator: string;
  type: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  seatsAvailable: number;
  rating: number;
  amenities: string[];
  boarding: string[];
  dropping: string[];
}

export function generateMockBuses(from: string, to: string): Bus[] {
  const operators = ["RedBus Travels", "IntrCity SmartBus", "VRL Travels", "Neeta Tours", "SRS Travels", "Orange Tours"];
  const types = ["Volvo Multi-Axle Sleeper", "AC Seater", "Sleeper", "Semi-Sleeper", "Volvo A/C"];

  return operators.map((op, i) => ({
    id: `BUS${1001 + i}`,
    operator: op,
    type: types[i % types.length],
    from,
    to,
    departure: randomTime(18 + i),
    arrival: randomTime(6 + i),
    duration: `${8 + i}h ${30}m`,
    price: 500 + i * 150,
    seatsAvailable: 5 + Math.floor(Math.random() * 20),
    rating: 3.5 + i * 0.15,
    amenities: ["WiFi", "Charging Point", "Water Bottle", "Blanket"].slice(0, 2 + (i % 3)),
    boarding: [`${from} Bus Stand`, `${from} Junction`],
    dropping: [`${to} Bus Stand`, `${to} City Center`],
  }));
}

export interface Hotel {
  id: string;
  name: string;
  city: string;
  address: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  originalPrice: number;
  amenities: string[];
  tags: string[];
  image: string;
  category: string;
}

export function generateMockHotels(city: string): Hotel[] {
  const hotels = [
    { name: `The Oberoi ${city}`, cat: "5 Star", price: 8500 },
    { name: `Taj Hotel ${city}`, cat: "5 Star", price: 7200 },
    { name: `Marriott ${city}`, cat: "5 Star", price: 6800 },
    { name: `Hyatt ${city}`, cat: "4 Star", price: 4500 },
    { name: `ITC Hotel ${city}`, cat: "4 Star", price: 3800 },
    { name: `Holiday Inn ${city}`, cat: "3 Star", price: 2500 },
    { name: `FabHotel ${city}`, cat: "Budget", price: 1200 },
    { name: `OYO Rooms ${city}`, cat: "Budget", price: 800 },
  ];

  return hotels.map((h, i) => ({
    id: `HTL${1001 + i}`,
    name: h.name,
    city,
    address: `${i + 1} Main Road, ${city}`,
    rating: 5 - i * 0.3,
    reviewCount: 500 + i * 100,
    pricePerNight: h.price,
    originalPrice: Math.floor(h.price * 1.2),
    amenities: ["WiFi", "AC", "Pool", "Spa", "Restaurant", "Parking"].slice(0, 4 + (i % 3)),
    tags: i < 3 ? ["Luxury"] : i < 5 ? ["Business"] : ["Budget"],
    image: [
      "https://images.unsplash.com/photo-1501117716987-c8e9d0c8a3c5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a4f8c1d9d6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542317854-0b9d5a5d4f4b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80",
    ][i % 8],
    category: h.cat,
  }));
}
