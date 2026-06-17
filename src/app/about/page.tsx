import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { Shield, Star, Users, Globe, Award, TrendingUp } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Siddharth Travels",
  description: "Learn about Siddharth Travels - India's trusted travel booking platform.",
};

const values = [
  { icon: Shield, title: "Trust & Safety", desc: "Secure payments and verified listings to keep your bookings safe.", color: "bg-blue-100 text-blue-600" },
  { icon: Star, title: "Best Price", desc: "We guarantee the best prices on flights, trains, buses and hotels.", color: "bg-yellow-100 text-yellow-600" },
  { icon: Users, title: "Customer First", desc: "24/7 support team dedicated to solving every traveler's problem.", color: "bg-green-100 text-green-600" },
  { icon: Globe, title: "Wide Coverage", desc: "5000+ routes and 10,000+ hotels across India and internationally.", color: "bg-purple-100 text-purple-600" },
  { icon: Award, title: "Award Winning", desc: "Recognized as India's best travel platform for 3 consecutive years.", color: "bg-orange-100 text-orange-600" },
  { icon: TrendingUp, title: "Always Growing", desc: "Continuously improving our platform to serve you better every day.", color: "bg-pink-100 text-pink-600" },
];

const team = [
  { name: "Siddharth Mehta", role: "Founder & CEO", avatar: "SM" },
  { name: "Priya Sharma", role: "Co-Founder & CTO", avatar: "PS" },
  { name: "Rahul Verma", role: "Head of Product", avatar: "RV" },
  { name: "Anjali Patel", role: "Head of Operations", avatar: "AP" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-hero-gradient py-16 text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h1 className="font-heading font-bold text-4xl text-white mb-4">
              About Siddharth Travels
            </h1>
            <p className="text-blue-200 text-lg leading-relaxed">
              Founded with a simple mission — to make travel affordable, accessible and enjoyable for every Indian.
              We&apos;ve been connecting travelers with their dream destinations since 2019.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-white py-10 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "2M+", label: "Happy Travelers" },
                { value: "5000+", label: "Routes Available" },
                { value: "10K+", label: "Partner Hotels" },
                { value: "500+", label: "Cities Covered" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="font-heading font-bold text-3xl text-orange-500">{value}</div>
                  <div className="text-sm text-gray-500 mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-14 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="section-title text-center mb-4">Our Story</h2>
            <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-4 text-center">
              <p>
                Siddharth Travels was born from a personal frustration — the pain of booking travel in India was unnecessarily complex and expensive. Our founder, after spending hours comparing prices across multiple platforms for a family trip, decided to build something better.
              </p>
              <p>
                Today, we&apos;re proud to serve over 2 million travelers every year, offering seamless booking for flights, trains, buses and hotels — all in one place, at the best prices guaranteed.
              </p>
              <p>
                We believe travel should be about the experience, not the hassle of booking. That&apos;s why we&apos;ve built a platform that&apos;s fast, transparent, and puts the traveler first — always.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="section-title text-center mb-2">Our Values</h2>
            <p className="section-subtitle text-center mb-8">What drives everything we do</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map(({ icon: Icon, title, desc, color }) => (
                <Card key={title} className="p-6">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${color} mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading font-semibold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-500">{desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-14 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="section-title text-center mb-2">Leadership Team</h2>
            <p className="section-subtitle text-center mb-8">The people building the future of travel</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {team.map(({ name, role, avatar }) => (
                <div key={name} className="text-center">
                  <div className="h-20 w-20 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                    {avatar}
                  </div>
                  <div className="font-heading font-semibold text-gray-900">{name}</div>
                  <div className="text-sm text-gray-500">{role}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
