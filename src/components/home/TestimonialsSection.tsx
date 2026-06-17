import { Star } from "lucide-react";
import { Card } from "@/components/ui/Card";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    review: "Booked flights to Goa at unbelievably low prices! The experience was seamless and I got my e-ticket instantly. Highly recommend Siddharth Travels!",
    avatar: "PS",
  },
  {
    name: "Rahul Verma",
    location: "Delhi",
    rating: 5,
    review: "Train booking was so easy. Got tatkal tickets without any hassle. Customer support team was very helpful when I had a query.",
    avatar: "RV",
  },
  {
    name: "Anjali Patel",
    location: "Ahmedabad",
    rating: 5,
    review: "Found amazing hotel deals in Jaipur for our family trip. The filters made it easy to find pet-friendly hotels. Great platform!",
    avatar: "AP",
  },
  {
    name: "Vikram Singh",
    location: "Bangalore",
    rating: 4,
    review: "Bus booking was super convenient. Real-time seat selection and boarding point info made the journey stress-free.",
    avatar: "VS",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="section-title">💬 What Our Travelers Say</h2>
          <p className="section-subtitle">Join millions of happy travelers</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map(({ name, location, rating, review, avatar }) => (
            <Card key={name} className="p-5">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"}`}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">&quot;{review}&quot;</p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="h-9 w-9 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm text-gray-900">{name}</div>
                  <div className="text-xs text-gray-400">{location}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
