import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Plane, QrCode, Star } from "lucide-react";

const stories = [
  ["Skip Airport Queues Like a Pro With This Little-Known Hack", "/flights", "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=700&q=80"],
  ["Top 15 Places to Visit in May in India", "/holidays?type=summer", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80"],
  ["10 Best Places to Visit in February in India", "/holidays?type=winter", "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=700&q=80"],
  ["Green Getaways: Odisha Eco Retreats", "/holidays?type=eco", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=80"],
  ["11 Perfect Places to Bring in New Year", "/holidays?type=new-year", "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=700&q=80"],
];

export function AppDownloadSection() {
  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#fff1ec] via-[#fff8f2] to-[#eef7ff] p-6 shadow-[0_18px_55px_rgba(15,23,42,0.14)] ring-1 ring-orange-100 md:p-8 lg:p-10">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-full bg-[#ff6d15]/10" />
          <div className="grid items-center gap-8 lg:grid-cols-[220px_1fr_420px]">
          <Link href="/flights" className="group grid h-44 w-44 shrink-0 place-items-center rounded-2xl bg-[#f4511e] text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#ff6d15] md:h-52 md:w-52">
            <div className="text-center">
              <Plane className="mx-auto h-20 w-20 fill-white transition group-hover:-translate-y-1" />
              <div className="font-heading text-3xl font-extrabold">Siddharth Travels</div>
              <div className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80">Book smarter</div>
            </div>
          </Link>
          <div className="flex-1">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#087bf4]">Siddharth Travels app</p>
            <h2 className="font-heading text-3xl font-bold text-gray-950">Download the App</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-gray-600">
              Keep flights, hotels, trains and buses in one place with faster booking and live trip updates.
            </p>
            <ul className="mt-5 grid gap-3 text-base text-gray-900 sm:grid-cols-2">
              <li className="flex items-start gap-2 rounded-xl bg-white/70 p-3 ring-1 ring-white">
                <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-[#ff6d15]" />
                <span>Get up to <b>25% Off</b> with <span className="rounded-full border border-gray-300 bg-white px-2 py-0.5 text-sm font-bold">GETAPP</span></span>
              </li>
              <li className="flex items-start gap-2 rounded-xl bg-white/70 p-3 ring-1 ring-white">
                <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-[#ff6d15]" />
                <span>Auto web check-in with boarding pass.</span>
              </li>
              <li className="flex items-start gap-2 rounded-xl bg-white/70 p-3 ring-1 ring-white sm:col-span-2">
                <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-[#ff6d15]" />
                <span>Track flight status, boarding gate, baggage belt and more.</span>
              </li>
            </ul>
          </div>
          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center lg:justify-end">
            <div className="rounded-2xl bg-white/75 p-4 shadow-sm ring-1 ring-white">
              <div className="mb-5 flex items-center gap-3">
                <span className="rounded-lg bg-[#1f9d55] px-3 py-2 text-2xl font-bold text-white">4.8</span>
                <span className="flex text-[#f6ad00]">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}</span>
              </div>
              <div className="space-y-2">
                <Link href="/auth/signup" className="block rounded-xl bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-800">
                  ▶ GET IT ON<br /><span className="text-xl">Google Play</span>
                </Link>
                <Link href="/auth/signup" className="block rounded-xl bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-800">
                   Download on the<br /><span className="text-xl">App Store</span>
                </Link>
              </div>
            </div>
            <Link href="/auth/signup" className="hidden h-44 w-44 bg-white p-4 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-lg sm:block">
              <QrCode className="mb-2 h-5 w-5 text-gray-500" />
              <div className="grid h-full w-full grid-cols-5 gap-1">
                {Array.from({ length: 25 }, (_, i) => <span key={i} className={(i + Math.floor(i / 5)) % 3 === 0 ? "bg-black" : "bg-white"} />)}
              </div>
            </Link>
          </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-heading text-2xl font-bold text-gray-950">News And Travel Stories</h2>
            <Link href="/holidays" className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-bold text-[#ff6d15] transition hover:border-[#ff6d15] hover:bg-white">
              View All <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative">
            <div className="flex gap-5 overflow-x-auto pb-3 scrollbar-hide">
              {stories.map(([title, href, image]) => (
                <Link href={href} key={title} className="group relative h-[210px] min-w-[315px] overflow-hidden rounded-2xl shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-xl">
                  <Image src={image} alt="" fill sizes="315px" className="object-cover" unoptimized />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <h3 className="absolute bottom-5 left-5 right-5 text-base font-semibold leading-5 text-white">{title}</h3>
                  <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-[#ff6d15] transition group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
            <Link href="/holidays" className="absolute right-5 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-[#087bf4] shadow-xl">
              <ChevronRight className="h-7 w-7" />
            </Link>
          </div>
          <div className="mx-auto mt-4 h-1.5 w-11 rounded-full bg-gray-200">
            <div className="h-full w-5 rounded-full bg-[#087bf4]" />
          </div>
        </div>

        <div className="mt-20 max-w-[1400px]">
          <h2 className="mb-6 font-heading text-3xl font-bold text-gray-950">About Siddharth Travels</h2>
          <p className="text-lg leading-8 text-gray-600">
            Launched in 2007, Siddharth Travels is a technology company focused on empowering Indian travellers to plan, book and manage their trips across rail, air, buses and hotels. We assist travellers in making smarter travel decisions by offering easy booking, transparent fares, and trusted support.
          </p>
          <Link href="/about" className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-5 py-2.5 text-sm font-bold text-[#087bf4] transition hover:bg-blue-100">
            Read more <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  return null;
}
