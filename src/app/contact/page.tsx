"use client";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    toast.success("Message sent! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    setLoading(false);
  };

  return (
    <>
      <Header />
      <main className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h1 className="section-title text-3xl">Contact Us</h1>
            <p className="section-subtitle">We&apos;re here to help you 24/7</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact info */}
            <div className="space-y-4">
              {[
                { icon: Phone, title: "Call Us", info: "1800-123-4567", sub: "Toll-free · 24/7", color: "bg-blue-100 text-blue-600" },
                { icon: Mail, title: "Email Us", info: "support@siddharthtravels.com", sub: "Response within 24 hours", color: "bg-green-100 text-green-600" },
                { icon: MapPin, title: "Visit Us", info: "Mumbai, Maharashtra", sub: "India 400001", color: "bg-orange-100 text-orange-600" },
                { icon: Clock, title: "Working Hours", info: "Mon-Sun: 24/7", sub: "Always available", color: "bg-purple-100 text-purple-600" },
              ].map(({ icon: Icon, title, info, sub, color }) => (
                <Card key={title} className="p-5 flex items-start gap-4">
                  <div className={`h-11 w-11 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{title}</div>
                    <div className="text-sm text-gray-700 mt-0.5">{info}</div>
                    <div className="text-xs text-gray-400">{sub}</div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Contact form */}
            <div className="lg:col-span-2">
              <Card className="p-7">
                <h2 className="font-heading font-semibold text-lg text-gray-900 mb-5">Send us a Message</h2>
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="Full Name" placeholder="John Doe" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                    <Input label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="Phone" type="tel" placeholder="Mobile number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                      <select
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        value={form.subject}
                        onChange={e => setForm({ ...form, subject: e.target.value })}
                      >
                        <option value="">Select subject</option>
                        {["Booking Issue", "Payment Problem", "Cancellation", "Refund", "General Inquiry"].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea
                      rows={5}
                      placeholder="Describe your issue or query..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                      required
                    />
                  </div>
                  <Button type="submit" loading={loading} size="lg" className="w-full">
                    <Send className="h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
