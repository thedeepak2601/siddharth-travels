"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import {
  ArrowLeftRight, CalendarDays, ChevronLeft, ChevronRight,
  Headphones, LocateFixed, MapPin, Navigation, ShieldCheck,
  TrainFront, Users, X,
} from "lucide-react";
import { cn } from "@/lib/utils";

type SearchTab = "flights" | "hotels" | "trains" | "buses";
type Place = { code: string; name: string; state: string; country?: string; detail: string; };

const tabs: Array<{ id: SearchTab; label: string; img: string; tagline: string }> = [
  { id: "flights", label: "Flights", img: "/images/tab-flight.svg", tagline: "Book International and Domestic Flights" },
  { id: "hotels",  label: "Hotels",  img: "/images/tab-hotel.svg",  tagline: "Cheap Hotel Booking Online" },
  { id: "trains",  label: "Trains",  img: "/images/tab-train.svg",  tagline: "IRCTC Train Ticket Booking" },
  { id: "buses",   label: "Buses",   img: "/images/tab-bus.svg",    tagline: "Bus Ticket Booking Online" },
];

const airports: Place[] = [
  { code: "DEL", name: "New Delhi",  state: "Delhi",       country: "India", detail: "Delhi Indira Gandhi International Airport" },
  { code: "BOM", name: "Mumbai",     state: "Maharashtra", country: "India", detail: "Mumbai Chhatrapati Shivaji International Airport" },
  { code: "HYD", name: "Hyderabad",  state: "Telangana",   country: "India", detail: "Rajiv Gandhi International Airport" },
  { code: "BLR", name: "Bengaluru",  state: "Karnataka",   country: "India", detail: "Kempegowda International Airport" },
  { code: "MAA", name: "Chennai",    state: "Tamil Nadu",  country: "India", detail: "Chennai International Airport" },
  { code: "GOI", name: "Goa",        state: "Goa",         country: "India", detail: "Manohar International Airport" },
  { code: "JAI", name: "Jaipur",     state: "Rajasthan",   country: "India", detail: "Jaipur International Airport" },
  { code: "CCU", name: "Kolkata",    state: "West Bengal", country: "India", detail: "Netaji Subhas Chandra Bose International Airport" },
  { code: "PNQ", name: "Pune",       state: "Maharashtra", country: "India", detail: "Pune Airport" },
  { code: "PAT", name: "Patna",      state: "Bihar",       country: "India", detail: "Jay Prakash Narayan International Airport" },
];

const trainStations: Place[] = [
  { code: "NDLS", name: "New Delhi",          state: "Delhi",         detail: "New Delhi (NDLS)" },
  { code: "LTT",  name: "Lokmanyatilak T",    state: "Maharashtra",   detail: "Lokmanyatilak T (LTT)" },
  { code: "HWH",  name: "Howrah Jn",          state: "West Bengal",   detail: "Howrah Jn (HWH)" },
  { code: "NZM",  name: "H Nizamuddin",       state: "Delhi",         detail: "H Nizamuddin (NZM)" },
  { code: "ANVT", name: "Anand Vihar TRM",    state: "Delhi",         detail: "Anand Vihar TRM (ANVT)" },
  { code: "CSMT", name: "C Shivaji Mah T",    state: "Maharashtra",   detail: "C Shivaji Mah T (CSMT)" },
  { code: "GKP",  name: "Gorakhpur Jn",       state: "Uttar Pradesh", detail: "Gorakhpur Jn (GKP)" },
  { code: "CNB",  name: "Kanpur Central",     state: "Uttar Pradesh", detail: "Kanpur Central (CNB)" },
  { code: "SBC",  name: "Bengaluru City Jn",  state: "Karnataka",     detail: "Bengaluru City Jn (SBC)" },
  { code: "MAS",  name: "Chennai Central",    state: "Tamil Nadu",    detail: "Chennai Central (MAS)" },
];

const hotelCities: Place[] = [
  { code: "MAA", name: "Chennai",   state: "Tamil Nadu",  detail: "1401 Properties" },
  { code: "CCU", name: "Kolkata",   state: "West Bengal", detail: "968 Properties"  },
  { code: "DEL", name: "New Delhi", state: "Delhi",       detail: "4688 Properties" },
  { code: "ATQ", name: "Amritsar",  state: "Punjab",      detail: "771 Properties"  },
  { code: "BOM", name: "Mumbai",    state: "Maharashtra", detail: "1714 Properties" },
  { code: "BLR", name: "Bengaluru", state: "Karnataka",   detail: "2100 Properties" },
];

const busCities: Place[] = [
  { code: "HYD", name: "Hyderabad",  state: "Telangana",     detail: "Telangana"     },
  { code: "BLR", name: "Bangalore",  state: "Karnataka",     detail: "Karnataka"     },
  { code: "MAA", name: "Chennai",    state: "Tamil Nadu",    detail: "Tamil Nadu"    },
  { code: "GOA", name: "Goa",        state: "Goa",           detail: "Goa"           },
  { code: "VJA", name: "Vijayawada", state: "Andhra Pradesh",detail: "Andhra Pradesh"},
  { code: "NLR", name: "Nellore",    state: "Andhra Pradesh",detail: "Andhra Pradesh"},
];

function filterPlaces(data: Place[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return data.slice(0, 8);
  return data.filter((p) =>
    [p.code, p.name, p.state, p.country, p.detail].filter(Boolean)
      .some((v) => v!.toLowerCase().includes(q))
  ).slice(0, 8);
}

function tabFromPath(pathname: string): SearchTab {
  if (pathname.startsWith("/hotels")) return "hotels";
  if (pathname.startsWith("/trains")) return "trains";
  if (pathname.startsWith("/buses")) return "buses";
  return "flights";
}

// ── Date helpers ──────────────────────────────────────────────
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const SHORT_MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function fmtDisplay(d: Date) { return `${DAYS[d.getDay()]}, ${d.getDate()} ${SHORT_MONTHS[d.getMonth()]}`; }
function fmtSlash(d: Date)   { return `${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}/${d.getFullYear()}`; }
function daysInMonth(y: number, m: number) { return new Date(y, m + 1, 0).getDate(); }
function firstDay(y: number, m: number)    { return new Date(y, m, 1).getDay(); }
function sameDay(a: Date, b: Date) { return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate(); }

const HOLIDAYS = [
  { name: "Muharram/Ashura",             dates: "Fri, 26 Jun · 1 Day" },
  { name: "Muharram/Ashura (Long Weekend)", dates: "Fri, 26 Jun - Sun, 28 Jun · 3 Days" },
];

// ── Calendar Popover ──────────────────────────────────────────
function CalendarPopover({ departure, returnDate, onSelect, isRoundTrip }: {
  departure: Date | null; returnDate: Date | null;
  onSelect: (d: Date) => void; isRoundTrip: boolean;
}) {
  const today = useMemo(() => { const d = new Date(); d.setHours(0,0,0,0); return d; }, []);
  const [leftMonth, setLeftMonth] = useState(() => {
    const d = departure ?? today;
    return { year: d.getFullYear(), month: d.getMonth() };
  });
  const right = useMemo(() => {
    const m = leftMonth.month + 1;
    return m > 11 ? { year: leftMonth.year + 1, month: 0 } : { year: leftMonth.year, month: m };
  }, [leftMonth]);

  const isInRange = (d: Date) => !!(departure && returnDate && d > departure && d < returnDate);
  const isSel     = (d: Date) => !!(departure && sameDay(d, departure)) || !!(returnDate && sameDay(d, returnDate));

  function renderMonth({ year, month }: { year: number; month: number }, showPrev: boolean, showNext: boolean) {
    const total = daysInMonth(year, month);
    const start = firstDay(year, month);
    const cells: (number | null)[] = Array(start).fill(null);
    for (let d = 1; d <= total; d++) cells.push(d);

    return (
      <div className="flex-1">
        <div className="mb-4 flex items-center justify-between px-1">
          {showPrev
            ? <button type="button" onClick={() => setLeftMonth(({year:y,month:m})=>m===0?{year:y-1,month:11}:{year:y,month:m-1})} className="rounded-full p-1 hover:bg-gray-100"><ChevronLeft className="h-5 w-5"/></button>
            : <span className="w-7"/>}
          <span className="text-base font-semibold">{MONTHS[month]} {year}</span>
          {showNext
            ? <button type="button" onClick={() => setLeftMonth(({year:y,month:m})=>m===11?{year:y+1,month:0}:{year:y,month:m+1})} className="rounded-full p-1 hover:bg-gray-100"><ChevronRight className="h-5 w-5"/></button>
            : <span className="w-7"/>}
        </div>
        <div className="grid grid-cols-7 text-center text-xs font-medium text-gray-400 mb-2">
          {DAYS.map(d => <span key={d}>{d}</span>)}
        </div>
        <div className="grid grid-cols-7">
          {cells.map((day, i) => {
            if (!day) return <span key={`e${i}`}/>;
            const date = new Date(year, month, day);
            const past = date < today;
            const sel  = isSel(date);
            const inR  = isInRange(date);
            const isStart = departure && sameDay(date, departure);
            const isEnd   = returnDate && sameDay(date, returnDate);
            return (
              <div key={day} className={cn("flex flex-col items-center", inR && "bg-blue-50", isStart && isRoundTrip && "rounded-l-xl", isEnd && isRoundTrip && "rounded-r-xl")}>
                <button
                  type="button" disabled={past}
                  onMouseDown={() => !past && onSelect(date)}
                  className={cn(
                    "mx-auto flex h-10 w-10 flex-col items-center justify-center rounded-xl text-sm font-medium transition-colors leading-none",
                    past && "cursor-not-allowed text-gray-300",
                    !past && !sel && !inR && "hover:bg-gray-100 text-gray-800",
                    inR && "text-gray-800",
                    sel && "bg-[#087bf4] text-white font-bold",
                  )}
                >
                  <span>{day}</span>
                  <span className={cn("text-[9px] font-normal", sel ? "text-blue-200" : "text-gray-400")}>--</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="absolute left-0 top-full z-50 mt-1 w-[700px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-white shadow-[0_18px_45px_rgba(15,23,42,0.18)]">
      <div className="flex gap-8 p-6">
        {renderMonth(leftMonth, true, false)}
        <div className="w-px bg-gray-100 self-stretch"/>
        {renderMonth(right, false, true)}
      </div>
      {/* Holiday pills */}
      <div className="flex items-center gap-3 border-t border-gray-100 px-6 py-4 flex-wrap">
        {HOLIDAYS.map((h) => (
          <button key={h.name} type="button"
            className="flex items-center gap-2.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-left hover:bg-gray-50">
            <span className="text-lg">🌙</span>
            <div>
              <div className="text-xs font-semibold text-gray-900 leading-tight">{h.name}</div>
              <div className="text-[11px] text-gray-500">{h.dates}</div>
            </div>
          </button>
        ))}
        <button type="button" className="ml-auto flex items-center gap-1 text-sm font-semibold text-[#ff6d15]">
          Holiday List <ChevronRight className="h-4 w-4"/>
        </button>
      </div>
    </div>
  );
}

// ── Airport Popover ───────────────────────────────────────────
function AirportPopover({ query, onSelect }: { query: string; onSelect: (v: string) => void }) {
  const results = filterPlaces(airports, query);
  return (
    <div className="absolute left-0 top-full z-50 mt-1 w-[420px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-white shadow-[0_18px_45px_rgba(15,23,42,0.18)]">
      <div className="px-5 pt-5 pb-2 text-xl font-bold text-gray-900">
        {query ? "Matching Airports" : "Popular Airports"}
      </div>
      <div className="divide-y divide-gray-100 pb-2 max-h-[340px] overflow-y-auto">
        {results.map((p) => (
          <button key={p.code} type="button" onMouseDown={() => onSelect(`${p.name}, ${p.state}${p.country?`, ${p.country}`:""}`)}
            className="flex w-full items-center gap-4 px-5 py-3.5 text-left hover:bg-gray-50">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gray-200 bg-gray-50 text-xs font-bold text-gray-700">
              {p.code}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-gray-900 truncate">{p.name}, {p.state}{p.country?`, ${p.country}`:""}</span>
              <span className="block text-xs text-gray-500 truncate">{p.detail}</span>
            </span>
          </button>
        ))}
        {results.length === 0 && <div className="px-5 py-4 text-sm text-gray-400">No results found</div>}
      </div>
    </div>
  );
}

// ── Train Station Popover ─────────────────────────────────────
function StationPopover({ query, onSelect }: { query: string; onSelect: (v: string) => void }) {
  const results = filterPlaces(trainStations, query);
  return (
    <div className="absolute left-0 top-full z-50 mt-1 w-[420px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-white shadow-[0_18px_45px_rgba(15,23,42,0.18)]">
      <div className="px-5 pt-5 pb-2 text-base font-bold text-gray-900">
        {query ? "Matching Stations" : "Popular Stations"}
      </div>
      <div className="divide-y divide-gray-100 pb-2 max-h-[340px] overflow-y-auto">
        {results.map((p) => (
          <button key={p.code} type="button" onMouseDown={() => onSelect(p.detail)}
            className="flex w-full items-center gap-4 px-5 py-3.5 text-left hover:bg-gray-50">
            {/* Diamond station icon */}
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gray-200 bg-gray-50">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L22 12L12 22L2 12Z"/>
                <path d="M12 6L18 12L12 18L6 12Z" fill="currentColor" fillOpacity="0.1"/>
              </svg>
            </span>
            <span className="text-sm font-semibold text-gray-900">{p.detail}</span>
          </button>
        ))}
        {results.length === 0 && <div className="px-5 py-4 text-sm text-gray-400">No results found</div>}
      </div>
    </div>
  );
}

// ── Hotel Destination Popover ─────────────────────────────────
function HotelPopover({ query, onSelect }: { query: string; onSelect: (v: string) => void }) {
  const results = filterPlaces(hotelCities, query);
  return (
    <div className="absolute left-0 top-full z-50 mt-1 w-[400px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-white shadow-[0_18px_45px_rgba(15,23,42,0.18)]">
      {/* Hotels near me */}
      <button type="button" className="flex w-full items-center justify-between border-b border-gray-100 px-5 py-4 hover:bg-gray-50">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-50">
            <LocateFixed className="h-5 w-5 text-blue-600"/>
          </span>
          <span className="text-sm font-semibold text-gray-900">Hotels near me</span>
        </div>
        <Navigation className="h-4 w-4 text-gray-400"/>
      </button>
      <div className="px-5 pt-3 pb-1 text-sm font-bold text-gray-900">Popular Destinations</div>
      <div className="divide-y divide-gray-100 pb-2 max-h-[300px] overflow-y-auto">
        {results.map((p) => (
          <button key={p.code} type="button" onMouseDown={() => onSelect(p.name)}
            className="flex w-full items-center gap-4 px-5 py-3 text-left hover:bg-gray-50">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gray-200 bg-gray-50">
              <MapPin className="h-4 w-4 text-gray-400"/>
            </span>
            <span>
              <span className="block text-sm font-semibold text-gray-900">{p.name}</span>
              <span className="block text-xs text-gray-500">{p.detail}</span>
            </span>
          </button>
        ))}
        {results.length === 0 && <div className="px-5 py-4 text-sm text-gray-400">No results found</div>}
      </div>
    </div>
  );
}

// ── Bus City Popover ──────────────────────────────────────────
function BusPopover({ query, onSelect }: { query: string; onSelect: (v: string) => void }) {
  const results = filterPlaces(busCities, query);
  return (
    <div className="absolute left-0 top-full z-50 mt-1 w-[320px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-white shadow-[0_18px_45px_rgba(15,23,42,0.18)]">
      <div className="bg-gray-50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">POPULAR CITIES</div>
      <div className="divide-y divide-gray-100 pb-2 max-h-[320px] overflow-y-auto">
        {results.map((p) => (
          <button key={p.code} type="button" onMouseDown={() => onSelect(p.name)}
            className="flex w-full items-center gap-4 px-5 py-3.5 text-left hover:bg-gray-50">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gray-200 bg-gray-50">
              {/* Building/city icon */}
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="7" width="18" height="14" rx="1"/><path d="M8 7V5a2 2 0 0 1 4 0v2"/><line x1="3" y1="11" x2="21" y2="11"/><line x1="8" y1="11" x2="8" y2="21"/><line x1="12" y1="11" x2="12" y2="21"/><line x1="16" y1="11" x2="16" y2="21"/>
              </svg>
            </span>
            <span>
              <span className="block text-sm font-semibold text-gray-900">{p.name}</span>
              <span className="block text-xs text-gray-500">{p.state}</span>
            </span>
          </button>
        ))}
        {results.length === 0 && <div className="px-5 py-4 text-sm text-gray-400">No results found</div>}
      </div>
    </div>
  );
}

// ── Travellers & Class Popover ────────────────────────────────
function TravellerNumberRow({ label, sub, value, onChange, min, max, disabledAbove }: {
  label:string; sub:string; value:number; onChange:(v:number)=>void; min:number; max:number; disabledAbove?: number;
}) {
  return (
    <div className="py-3 border-b border-gray-100 last:border-0">
      <div className="mb-2">
        <div className="text-sm font-semibold text-gray-900">{label}</div>
        <div className="text-xs text-gray-400">{sub}</div>
      </div>
      <div className="flex gap-2 flex-wrap">
        {Array.from({length: max - min + 1}, (_, i) => i + min).map((n) => {
          const blocked = disabledAbove !== undefined && n > disabledAbove;
          return (
            <button key={n} type="button" onClick={() => !blocked && onChange(n)}
              disabled={blocked}
              className={cn(
                "h-9 w-9 rounded-lg border text-sm font-semibold transition",
                value === n
                  ? "border-[#087bf4] bg-[#087bf4] text-white"
                  : "border-gray-200 text-gray-700 hover:border-[#087bf4] hover:text-[#087bf4]",
                blocked && "opacity-30 cursor-not-allowed"
              )}
            >
              {n}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TravellersPopover({ adults, childrenCount, infants, cabinClass, setAdults, setChildren, setInfants, setCabinClass, onDone }: {
  adults: number; childrenCount: number; infants: number; cabinClass: string;
  setAdults:(v:number)=>void; setChildren:(v:number)=>void; setInfants:(v:number)=>void;
  setCabinClass:(v:string)=>void; onDone:()=>void;
}) {
  const CLASSES = ["Economy", "Premium Economy", "Business"];

  return (
    <div className="absolute right-0 top-full z-50 mt-1 w-[420px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-white shadow-[0_18px_45px_rgba(15,23,42,0.18)]">
      <div className="p-5">
        <div className="text-base font-bold text-gray-900 mb-3">Travellers</div>
        <TravellerNumberRow label="Adults" sub="12 yrs or above" value={adults}
          onChange={(v) => { setAdults(v); setInfants(Math.min(infants, v)); }} min={1} max={9}/>
        <TravellerNumberRow label="Children" sub="2 - 12 yrs" value={childrenCount} onChange={setChildren} min={0} max={8}/>
        <TravellerNumberRow label="Infants" sub="0 - 2 yrs" value={infants}
          onChange={(v) => setInfants(Math.min(v, adults))} min={0} max={4} disabledAbove={adults}/>

        {/* Group booking note */}
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-600">
          <Users className="h-4 w-4 shrink-0 text-gray-400"/>
          <span>Planning a trip for <strong>more than 9 travellers?</strong>{" "}
            <button type="button" className="font-semibold text-[#ff6d15] hover:underline">Create Group Booking</button>
          </span>
        </div>

        {/* Class */}
        <div className="mt-4">
          <div className="text-sm font-bold text-gray-900 mb-2">Class</div>
          <div className="flex flex-wrap gap-2">
            {CLASSES.map((c) => (
              <button key={c} type="button" onClick={() => setCabinClass(c)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-semibold transition",
                  cabinClass === c ? "border-[#087bf4] bg-[#087bf4] text-white" : "border-gray-300 text-gray-700 hover:border-[#087bf4]"
                )}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-end border-t border-gray-100 px-5 py-3">
        <button type="button" onClick={onDone}
          className="rounded-xl bg-[#ff6d15] px-8 py-2.5 text-sm font-bold text-white hover:bg-[#ea580c] transition">
          Done
        </button>
      </div>
    </div>
  );
}

// ── Hotel Rooms & Guests Popover ──────────────────────────────
function RoomsPopover({ rooms, adults, childrenCount, setRooms, setAdults, setChildren, onDone }: {
  rooms:number; adults:number; childrenCount:number;
  setRooms:(v:number)=>void; setAdults:(v:number)=>void; setChildren:(v:number)=>void;
  onDone:()=>void;
}) {
  const rows = [
    { label:"Rooms",    sub:"Minimum 1",      val:rooms,    set:setRooms,    min:1, max:9, icon:"🚪" },
    { label:"Adults",   sub:"13 years & above",val:adults,  set:setAdults,   min:1, max:9, icon:"👤" },
    { label:"Children", sub:"0-12 years",      val:childrenCount,set:setChildren, min:0, max:6, icon:"👶" },
  ];
  return (
    <div className="absolute right-0 top-full z-50 mt-1 w-[320px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-white shadow-[0_18px_45px_rgba(15,23,42,0.18)]">
      <div className="p-5 space-y-0 divide-y divide-gray-100">
        {rows.map(({ label, sub, val, set, min, max }) => (
          <div key={label} className="flex items-center justify-between py-4">
            <div>
              <div className="text-sm font-semibold text-gray-900">{label}</div>
              <div className="text-xs text-gray-400">{sub}</div>
            </div>
            <div className="flex items-center gap-0 rounded-lg border border-orange-400 overflow-hidden">
              <button type="button" onClick={() => set(Math.max(min, val - 1))}
                className="px-3 py-2 text-orange-500 text-lg font-bold hover:bg-orange-50 transition">−</button>
              <span className="w-8 text-center text-sm font-bold text-gray-900">{val}</span>
              <button type="button" onClick={() => set(Math.min(max, val + 1))}
                className="px-3 py-2 text-orange-500 text-lg font-bold hover:bg-orange-50 transition">+</button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-end border-t border-gray-100 px-5 py-3">
        <button type="button" onClick={onDone}
          className="rounded-xl bg-[#ff6d15] px-8 py-2.5 text-sm font-bold text-white hover:bg-[#ea580c] transition">
          Done
        </button>
      </div>
    </div>
  );
}

// ── Cell ──────────────────────────────────────────────────────
function Cell({ className, children, onClick }: { className?: string; children: React.ReactNode; onClick?: () => void }) {
  return (
    <div onClick={onClick} className={cn("relative flex min-h-[68px] flex-col justify-center border-b border-gray-200 px-4 py-3 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0", className)}>
      {children}
    </div>
  );
}

// ── Main Widget ───────────────────────────────────────────────
export function SearchWidget() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState<SearchTab>(() => tabFromPath(pathname));
  const [open, setOpen] = useState<string | null>(null);
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const [tripType, setTripType] = useState("oneway");
  const [from, setFrom] = useState("");
  const [to, setTo]     = useState("");
  const [hotelCity, setHotelCity] = useState("");
  const [busFrom, setBusFrom]     = useState("");
  const [busTo, setBusTo]         = useState("");

  const today    = useMemo(() => { const d = new Date(); d.setHours(0,0,0,0); return d; }, []);
  const tomorrow = useMemo(() => { const d = new Date(today); d.setDate(d.getDate()+1); return d; }, [today]);

  const [departure,  setDeparture]  = useState<Date|null>(tomorrow);
  const [returnDate, setReturnDate] = useState<Date|null>(null);
  const [calSel,     setCalSel]     = useState<"departure"|"return">("departure");

  // Flight travellers
  const [fAdults,   setFAdults]   = useState(1);
  const [fChildren, setFChildren] = useState(0);
  const [fInfants,  setFInfants]  = useState(0);
  const [cabinClass,setCabinClass]= useState("Economy");

  // Hotel rooms
  const [rooms,    setRooms]    = useState(1);
  const [hAdults,  setHAdults]  = useState(2);
  const [hChildren,setHChildren]= useState(0);

  const [specialFare,      setSpecialFare]      = useState<string|null>(null);
  const [freeCancellation, setFreeCancellation] = useState(false);
  const [trainRefund,      setTrainRefund]      = useState(false);

  const totalTravellers = fAdults + fChildren + (fInfants > 0 ? fInfants : 0);
  const travLabel = `${totalTravellers} Traveller${totalTravellers>1?"s":""}, ${cabinClass}`;

  const handleDateSelect = useCallback((date: Date) => {
    if (calSel === "departure") {
      setDeparture(date);
      if (returnDate && date >= returnDate) setReturnDate(null);
      if (tripType === "roundtrip") {
        setCalSel("return");
      } else {
        setOpen(null);
      }
    } else {
      if (departure && date <= departure) { setDeparture(date); setReturnDate(null); setCalSel("return"); }
      else { setReturnDate(date); setOpen(null); setCalSel("departure"); }
    }
  }, [calSel, departure, returnDate, tripType]);

  const openDeparture = () => { setCalSel("departure"); setOpen("calendar"); };
  const openReturn    = () => { setCalSel("return");    setOpen("calendar"); if (tripType!=="roundtrip") setTripType("roundtrip"); };

  const handleTripType = (t: string) => {
    setTripType(t);
    if (t === "roundtrip") { setCalSel("return"); setOpen("calendar"); }
    else { setReturnDate(null); setOpen(null); setCalSel("departure"); }
  };

  const go = () => {
    const dep = (departure ?? today).toISOString().split("T")[0];
    if (activeTab === "hotels") {
      const co = returnDate ? returnDate.toISOString().split("T")[0] : tomorrow.toISOString().split("T")[0];
      router.push(`/hotels/search?city=${hotelCity||"New Delhi"}&checkin=${dep}&checkout=${co}&rooms=${rooms}&guests=${hAdults+hChildren}`);
    } else if (activeTab === "buses") {
      router.push(`/buses/search?from=${busFrom||"Hyderabad"}&to=${busTo||"Bangalore"}&date=${dep}`);
    } else if (activeTab === "trains") {
      router.push(`/trains/search?from=${from||"Delhi"}&to=${to||"Mumbai"}&date=${dep}&class=ALL`);
    } else {
      router.push(`/flights/search?from=${from||"New Delhi"}&to=${to||"Mumbai"}&departure=${dep}&tripType=${tripType}&adults=${fAdults}&children=${fChildren}&infants=${fInfants}&class=${cabinClass}`);
    }
  };

  const activeTabData = tabs.find((t) => t.id === activeTab)!;

  return (
    <div ref={widgetRef} className="w-full">
      {/* Tab bar */}
      <div className="flex items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">
        <div className="flex items-center overflow-x-auto">
          {tabs.map(({ id, label, img }) => (
            <button key={id} type="button"
              onClick={() => { setActiveTab(id); setOpen(null); }}
              className={cn("relative flex shrink-0 items-center gap-2.5 px-4 py-4 text-sm font-semibold transition-colors",
                activeTab===id ? "text-gray-900" : "text-gray-500 hover:text-gray-700")}>
              <span className="relative h-9 w-9 shrink-0">
                <Image src={img} alt={label} fill sizes="36px" className="object-contain"/>
              </span>
              {label}
              {activeTab===id && <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-t-full bg-blue-600"/>}
            </button>
          ))}
        </div>
        <span className="hidden text-sm font-medium text-gray-600 sm:block shrink-0 pl-4">{activeTabData.tagline}</span>
      </div>

      {/* Search card */}
      <div className="bg-white px-4 py-5 sm:px-6">

        {/* Flights: trip type */}
        {activeTab === "flights" && (
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {[["oneway","One Way"],["roundtrip","Round Trip"]].map(([id,lbl]) => (
                <button key={id} type="button" onClick={() => handleTripType(id)}
                  className={cn("rounded-full border px-5 py-1.5 text-sm font-semibold transition",
                    tripType===id ? "border-blue-600 text-blue-600" : "border-gray-300 text-gray-600 hover:border-gray-400")}>
                  {lbl}
                </button>
              ))}
            </div>
            <div className="hidden items-center gap-1.5 text-sm font-medium text-gray-600 sm:flex">
              <span className="text-green-500">✔</span> Hassle-Free Bookings
            </div>
          </div>
        )}

        {/* Fields bar */}
        <div className="flex flex-col items-stretch overflow-visible rounded-xl border border-gray-200 bg-white lg:flex-row lg:overflow-visible">

          {/* FLIGHTS */}
          {activeTab === "flights" && (
            <>
              <Cell className="flex-[2] min-w-0">
                <label className={cn("text-xs font-semibold", open==="from" ? "text-blue-600" : "text-gray-400")}>From</label>
                <input value={from} placeholder="From" autoComplete="off"
                  onFocus={() => setOpen("from")}
                  onChange={(e) => { setFrom(e.target.value); setOpen("from"); }}
                  className="mt-0.5 w-full bg-transparent text-sm font-bold text-gray-900 outline-none placeholder:font-normal placeholder:text-gray-400"/>
                {from && <button type="button" onClick={() => setFrom("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-gray-400 hover:bg-gray-100"><X className="h-4 w-4"/></button>}
                {open==="from" && <AirportPopover query={from} onSelect={(v)=>{ setFrom(v); setOpen(null); }}/>}
              </Cell>

              <div className="relative hidden w-0 items-center justify-center lg:flex">
                <button type="button" onClick={() => { const t=from; setFrom(to); setTo(t); }}
                  className="absolute z-10 flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm hover:bg-gray-50">
                  <ArrowLeftRight className="h-4 w-4 text-blue-600"/>
                </button>
              </div>

              <Cell className="flex-[2] min-w-0">
                <label className={cn("text-xs font-semibold", open==="to" ? "text-blue-600" : "text-gray-400")}>To</label>
                <input value={to} placeholder="To" autoComplete="off"
                  onFocus={() => setOpen("to")}
                  onChange={(e) => { setTo(e.target.value); setOpen("to"); }}
                  className="mt-0.5 w-full bg-transparent text-sm font-bold text-gray-900 outline-none placeholder:font-normal placeholder:text-gray-400"/>
                {to && <button type="button" onClick={() => setTo("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-gray-400 hover:bg-gray-100"><X className="h-4 w-4"/></button>}
                {open==="to" && <AirportPopover query={to} onSelect={(v)=>{ setTo(v); setOpen(null); }}/>}
              </Cell>

              <Cell className="min-w-[150px] cursor-pointer hover:bg-gray-50" onClick={openDeparture}>
                <label className={cn("text-xs font-semibold", open==="calendar"&&calSel==="departure" ? "text-blue-600" : "text-gray-400")}>Departure</label>
                <div className="mt-0.5 text-sm font-bold text-gray-900">
                  {departure ? fmtDisplay(departure) : <span className="font-normal text-gray-400">Select date</span>}
                </div>
                {open==="calendar" && <CalendarPopover departure={departure} returnDate={returnDate} onSelect={handleDateSelect} isRoundTrip={tripType==="roundtrip"}/>}
              </Cell>

              <Cell className="min-w-[140px] cursor-pointer hover:bg-gray-50" onClick={openReturn}>
                <label className={cn("text-xs font-semibold", open==="calendar"&&calSel==="return" ? "text-blue-600" : "text-gray-400")}>Return</label>
                <div className={cn("mt-0.5 text-sm", returnDate ? "font-bold text-gray-900" : "font-normal text-gray-400")}>
                  {returnDate ? fmtDisplay(returnDate) : "Return"}
                </div>
              </Cell>

              <Cell className="min-w-[180px] cursor-pointer hover:bg-gray-50" onClick={() => setOpen(open==="travellers" ? null : "travellers")}>
                <label className={cn("text-xs font-semibold", open==="travellers" ? "text-blue-600" : "text-gray-400")}>Travellers &amp; Class</label>
                <div className="mt-0.5 text-sm font-bold text-gray-900">{travLabel}</div>
                {open==="travellers" && (
                  <TravellersPopover
                    adults={fAdults} childrenCount={fChildren} infants={fInfants} cabinClass={cabinClass}
                    setAdults={setFAdults} setChildren={setFChildren} setInfants={setFInfants} setCabinClass={setCabinClass}
                    onDone={() => setOpen(null)}/>
                )}
              </Cell>
            </>
          )}

          {/* TRAINS */}
          {activeTab === "trains" && (
            <>
              <Cell className="flex-[2] min-w-0">
                <label className={cn("text-xs font-semibold flex items-center gap-1", open==="from" ? "text-blue-600" : "text-gray-400")}>
                  <TrainFront className="h-3.5 w-3.5"/> From
                </label>
                <input value={from} placeholder="Enter Origin" autoComplete="off"
                  onFocus={() => setOpen("from")}
                  onChange={(e) => { setFrom(e.target.value); setOpen("from"); }}
                  className="mt-0.5 w-full bg-transparent text-sm font-bold text-gray-900 outline-none placeholder:font-normal placeholder:text-gray-400"/>
                {from && <button type="button" onClick={() => setFrom("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-gray-400 hover:bg-gray-100"><X className="h-4 w-4"/></button>}
                {open==="from" && <StationPopover query={from} onSelect={(v)=>{ setFrom(v); setOpen(null); }}/>}
              </Cell>

              <Cell className="flex-[2] min-w-0">
                <label className={cn("text-xs font-semibold flex items-center gap-1", open==="to" ? "text-blue-600" : "text-gray-400")}>
                  <TrainFront className="h-3.5 w-3.5"/> To
                </label>
                <input value={to} placeholder="Enter Destination" autoComplete="off"
                  onFocus={() => setOpen("to")}
                  onChange={(e) => { setTo(e.target.value); setOpen("to"); }}
                  className="mt-0.5 w-full bg-transparent text-sm font-bold text-gray-900 outline-none placeholder:font-normal placeholder:text-gray-400"/>
                {to && <button type="button" onClick={() => setTo("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-gray-400 hover:bg-gray-100"><X className="h-4 w-4"/></button>}
                {open==="to" && <StationPopover query={to} onSelect={(v)=>{ setTo(v); setOpen(null); }}/>}
              </Cell>

              <Cell className="min-w-[160px] cursor-pointer hover:bg-gray-50" onClick={openDeparture}>
                <label className="text-xs font-semibold text-gray-400">Departure Date</label>
                <div className="mt-0.5 text-sm font-bold text-gray-900">
                  {departure ? fmtDisplay(departure) : <span className="font-normal text-gray-400">Select date</span>}
                </div>
                {open==="calendar" && <CalendarPopover departure={departure} returnDate={null} onSelect={handleDateSelect} isRoundTrip={false}/>}
              </Cell>
            </>
          )}

          {/* HOTELS */}
          {activeTab === "hotels" && (
            <>
              <Cell className="flex-[2] min-w-0">
                <label className={cn("text-xs font-semibold", open==="hotelCity" ? "text-blue-600" : "text-gray-400")}>Destination</label>
                <input value={hotelCity} placeholder="Enter city, area or property name" autoComplete="off"
                  onFocus={() => setOpen("hotelCity")}
                  onChange={(e) => { setHotelCity(e.target.value); setOpen("hotelCity"); }}
                  className="mt-0.5 w-full bg-transparent text-sm font-bold text-gray-900 outline-none placeholder:font-normal placeholder:text-gray-400"/>
                {open==="hotelCity" && <HotelPopover query={hotelCity} onSelect={(v)=>{ setHotelCity(v); setOpen(null); }}/>}
              </Cell>

              <Cell className="min-w-[150px] cursor-pointer hover:bg-gray-50" onClick={openDeparture}>
                <label className={cn("text-xs font-semibold", open==="calendar"&&calSel==="departure" ? "text-blue-600" : "text-gray-400")}>Check-in</label>
                <div className="mt-0.5 text-sm font-bold text-gray-900">
                  {departure ? fmtDisplay(departure) : <span className="font-normal text-gray-400">Select</span>}
                </div>
                {open==="calendar" && <CalendarPopover departure={departure} returnDate={returnDate} onSelect={handleDateSelect} isRoundTrip={false}/>}
              </Cell>

              <Cell className="min-w-[150px] cursor-pointer hover:bg-gray-50" onClick={openReturn}>
                <label className={cn("text-xs font-semibold", open==="calendar"&&calSel==="return" ? "text-blue-600" : "text-gray-400")}>Check-out</label>
                <div className={cn("mt-0.5 text-sm", returnDate ? "font-bold text-gray-900" : "font-normal text-gray-400")}>
                  {returnDate ? fmtDisplay(returnDate) : "Select"}
                </div>
              </Cell>

              <Cell className="min-w-[180px] cursor-pointer hover:bg-gray-50" onClick={() => setOpen(open==="rooms" ? null : "rooms")}>
                <label className={cn("text-xs font-semibold", open==="rooms" ? "text-blue-600" : "text-gray-400")}>Rooms &amp; Guests</label>
                <div className="mt-0.5 text-sm font-bold text-gray-900">{rooms} Room, {hAdults+hChildren} Guests</div>
                {open==="rooms" && (
                  <RoomsPopover rooms={rooms} adults={hAdults} childrenCount={hChildren}
                    setRooms={setRooms} setAdults={setHAdults} setChildren={setHChildren}
                    onDone={() => setOpen(null)}/>
                )}
              </Cell>
            </>
          )}

          {/* BUSES */}
          {activeTab === "buses" && (
            <>
              <Cell className="flex-1 min-w-0">
                <label className={cn("text-xs font-semibold flex items-center gap-1", open==="busFrom" ? "text-orange-500" : "text-gray-400")}>
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L19 21H5L12 2Z"/></svg>
                  Leaving From
                </label>
                <input value={busFrom} placeholder="Leaving From" autoComplete="off"
                  onFocus={() => setOpen("busFrom")}
                  onChange={(e) => { setBusFrom(e.target.value); setOpen("busFrom"); }}
                  className="mt-0.5 w-full bg-transparent text-sm font-bold text-gray-900 outline-none placeholder:font-normal placeholder:text-gray-400"/>
                {open==="busFrom" && <BusPopover query={busFrom} onSelect={(v)=>{ setBusFrom(v); setOpen(null); }}/>}
              </Cell>

              <div className="relative hidden w-0 items-center justify-center lg:flex">
                <button type="button" onClick={() => { const t=busFrom; setBusFrom(busTo); setBusTo(t); }}
                  className="absolute z-10 flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm hover:bg-gray-50">
                  <ArrowLeftRight className="h-4 w-4 text-gray-400"/>
                </button>
              </div>

              <Cell className="flex-1 min-w-0">
                <label className={cn("text-xs font-semibold flex items-center gap-1", open==="busTo" ? "text-orange-500" : "text-gray-400")}>
                  <MapPin className="h-3.5 w-3.5"/> Going To
                </label>
                <input value={busTo} placeholder="Going To" autoComplete="off"
                  onFocus={() => setOpen("busTo")}
                  onChange={(e) => { setBusTo(e.target.value); setOpen("busTo"); }}
                  className="mt-0.5 w-full bg-transparent text-sm font-bold text-gray-900 outline-none placeholder:font-normal placeholder:text-gray-400"/>
                {open==="busTo" && <BusPopover query={busTo} onSelect={(v)=>{ setBusTo(v); setOpen(null); }}/>}
              </Cell>

              <Cell className="min-w-[170px] cursor-pointer hover:bg-gray-50" onClick={openDeparture}>
                <label className="text-xs font-semibold text-gray-400 flex items-center gap-1">
                  <CalendarDays className="h-3.5 w-3.5"/> Departure
                </label>
                <div className="mt-0.5 text-sm font-bold text-gray-900">
                  {departure ? fmtSlash(departure) : "Select date"}
                </div>
                {open==="calendar" && <CalendarPopover departure={departure} returnDate={null} onSelect={handleDateSelect} isRoundTrip={false}/>}
              </Cell>

              <Cell className="min-w-[90px] cursor-pointer hover:bg-gray-50 items-center justify-center text-center"
                onClick={() => setDeparture(today)}>
                <span className="text-sm font-semibold text-gray-700">Today</span>
              </Cell>

              <Cell className="min-w-[105px] cursor-pointer hover:bg-gray-50 items-center justify-center text-center"
                onClick={() => setDeparture(tomorrow)}>
                <span className="text-sm font-semibold text-gray-700">Tomorrow</span>
              </Cell>
            </>
          )}

          {/* Search button */}
          <button type="button" onClick={go}
            className="flex shrink-0 items-center justify-center gap-1.5 rounded-b-xl bg-[#ff6d15] px-8 py-4 text-base font-bold text-white transition hover:bg-[#ea580c] whitespace-nowrap lg:rounded-b-none lg:rounded-r-xl">
            Search <ChevronRight className="h-5 w-5"/>
          </button>
        </div>

        {/* Flights extra */}
        {activeTab === "flights" && (
          <>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold text-gray-700">Special Fares <span className="font-normal text-gray-400">(Optional)</span> :</span>
              {["Student","Senior Citizen","Armed Forces"].map((fare) => (
                <button key={fare} type="button" onClick={() => setSpecialFare((c) => c===fare ? null : fare)}
                  className={cn("rounded-full border px-4 py-1 text-sm font-medium transition",
                    specialFare===fare ? "border-blue-500 bg-blue-50 text-blue-600" : "border-gray-300 text-gray-600 hover:border-gray-400")}>
                  {fare}
                </button>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-600">
              <label className="flex cursor-pointer items-center gap-2.5">
                <input type="checkbox" checked={freeCancellation} onChange={(e) => setFreeCancellation(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 accent-blue-600"/>
                <span className="font-semibold text-gray-900">Always opt for Free Cancellation</span>
              </label>
              <span className="text-gray-300">•</span>
              <span>₹0 cancellation fee</span>
              <span className="text-gray-300">•</span>
              <span>No-questions-asked instant refunds</span>
              <span className="text-gray-300">•</span>
              <span className="flex items-center gap-1"><Headphones className="h-4 w-4 text-gray-400"/> Priority customer service</span>
              <ShieldCheck className="ml-auto h-5 w-5 shrink-0 text-blue-600"/>
            </div>
          </>
        )}

        {/* Trains extra */}
        {activeTab === "trains" && (
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-lg border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-600">
            <label className="flex cursor-pointer items-center gap-2.5">
              <input type="checkbox" checked={trainRefund} onChange={(e) => setTrainRefund(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 accent-blue-600"/>
              <span className="font-semibold text-gray-900">Get a full train fare refund</span>
            </label>
            <span className="hidden text-gray-300 sm:inline">|</span>
            <span>₹0 cancellation fee</span>
            <span className="text-gray-300">•</span>
            <span>Instant full train fare refunds</span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1"><Headphones className="h-4 w-4 text-gray-400"/> 24×7 premium customer support</span>
            <span className="text-gray-300">•</span>
            <span>No documentation required</span>
          </div>
        )}
      </div>
    </div>
  );
}
