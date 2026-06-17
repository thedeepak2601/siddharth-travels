import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Home, Plane } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-[70vh] bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-9xl mb-4">✈️</div>
          <h1 className="font-heading font-bold text-4xl text-gray-900 mb-2">Oops! Page Not Found</h1>
          <p className="text-gray-500 mb-8">
            Looks like this flight got lost! The page you&apos;re looking for doesn&apos;t exist.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/">
              <Button size="lg">
                <Home className="h-4 w-4" />
                Go to Homepage
              </Button>
            </Link>
            <Link href="/flights">
              <Button variant="outline" size="lg">
                <Plane className="h-4 w-4" />
                Book Flights
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
