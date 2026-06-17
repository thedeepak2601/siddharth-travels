import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection, StatsSection } from "@/components/home/HeroSection";
import { OffersSection } from "@/components/home/OffersSection";
import { DestinationsSection } from "@/components/home/DestinationsSection";
import { AppDownloadSection, NewsletterSection } from "@/components/home/AppSection";

export const metadata: Metadata = {
  title: "Siddharth Travels - Book Flights, Trains, Buses & Hotels",
  description:
    "India's trusted travel booking platform. Find the best deals on flights, trains, buses and hotels. Book now and save with exclusive offers.",
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <OffersSection />
        <DestinationsSection />
        <AppDownloadSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
