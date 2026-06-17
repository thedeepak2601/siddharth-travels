"use client";
import { useState } from "react";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Plus, MessageSquare, Clock, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

const tickets = [
  { id: "TKT001", subject: "Flight refund pending", message: "My flight was cancelled but refund not received.", status: "IN_PROGRESS", date: "10 Dec 2024" },
  { id: "TKT002", subject: "Unable to download ticket", message: "The download button is not working on the app.", status: "RESOLVED", date: "05 Dec 2024" },
  { id: "TKT003", subject: "Hotel booking not confirmed", message: "Payment was deducted but hotel not confirmed.", status: "OPEN", date: "01 Dec 2024" },
];

const statusConfig = {
  OPEN: { label: "Open", variant: "warning" as const, icon: Clock },
  IN_PROGRESS: { label: "In Progress", variant: "info" as const, icon: MessageSquare },
  RESOLVED: { label: "Resolved", variant: "success" as const, icon: CheckCircle },
  CLOSED: { label: "Closed", variant: "default" as const, icon: CheckCircle },
};

export default function SupportPage() {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ subject: "", category: "", message: "" });

  const submit = () => {
    if (!form.subject || !form.message) return toast.error("Subject and message are required");
    toast.success("Ticket submitted! We'll respond within 24 hours.");
    setShowModal(false);
    setForm({ subject: "", category: "", message: "" });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-heading font-bold text-2xl text-gray-900">Support Tickets</h1>
        <Button size="sm" onClick={() => setShowModal(true)}>
          <Plus className="h-4 w-4" />
          New Ticket
        </Button>
      </div>

      <div className="space-y-3">
        {tickets.map(({ id, subject, message, status, date }) => {
          const { label, variant, icon: Icon } = statusConfig[status as keyof typeof statusConfig];
          return (
            <Card key={id} className="p-5 hover:border-orange-200 transition-all cursor-pointer">
              <div className="flex items-start gap-4">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${status === "RESOLVED" ? "bg-green-100 text-green-600" : status === "OPEN" ? "bg-yellow-100 text-yellow-600" : "bg-blue-100 text-blue-600"}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900 text-sm">{subject}</h3>
                    <Badge variant={variant}>{label}</Badge>
                  </div>
                  <p className="text-sm text-gray-500 truncate">{message}</p>
                  <div className="text-xs text-gray-400 mt-1">{id} · {date}</div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title="Create Support Ticket" size="md">
        <div className="space-y-4">
          <Input
            label="Subject"
            placeholder="Brief description of your issue"
            value={form.subject}
            onChange={e => setForm({ ...form, subject: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
            >
              <option value="">Select category</option>
              {["Booking Issue", "Payment / Refund", "Cancellation", "Technical Problem", "Other"].map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea
              rows={4}
              placeholder="Describe your issue in detail..."
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
              required
            />
          </div>
          <div className="flex gap-3 pt-1">
            <Button variant="ghost" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={submit}>Submit Ticket</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
