"use client";
import { useState } from "react";
import { Card, Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Plus, Trash2, Tag } from "lucide-react";
import toast from "react-hot-toast";

const initOffers = [
  { id: "1", code: "STFLY500", title: "Flat ₹500 off on Flights", discount: 500, type: "FLAT", category: "FLIGHT", validTo: "2024-12-31", active: true },
  { id: "2", code: "STHOTEL20", title: "20% off on Hotels", discount: 20, type: "PERCENTAGE", category: "HOTEL", validTo: "2024-12-31", active: true },
  { id: "3", code: "STBUS100", title: "₹100 off on Buses", discount: 100, type: "FLAT", category: "BUS", validTo: "2024-12-31", active: true },
  { id: "4", code: "STFIRST", title: "First Booking Offer", discount: 200, type: "FLAT", category: "ALL", validTo: "2024-12-31", active: false },
];

export default function AdminOffersPage() {
  const [offers, setOffers] = useState(initOffers);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ code: "", title: "", discount: "", type: "FLAT", category: "ALL", validTo: "" });

  const toggle = (id: string) => {
    setOffers(prev => prev.map(o => o.id === id ? { ...o, active: !o.active } : o));
    toast.success("Offer status updated");
  };

  const remove = (id: string) => {
    setOffers(prev => prev.filter(o => o.id !== id));
    toast.success("Offer deleted");
  };

  const save = () => {
    if (!form.code || !form.title || !form.discount) return toast.error("All fields required");
    setOffers(prev => [...prev, { ...form, id: Date.now().toString(), discount: Number(form.discount), active: true }]);
    toast.success("Offer created!");
    setShowModal(false);
    setForm({ code: "", title: "", discount: "", type: "FLAT", category: "ALL", validTo: "" });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-heading font-bold text-2xl text-gray-900">Offers & Coupons</h1>
        <Button size="sm" onClick={() => setShowModal(true)}>
          <Plus className="h-4 w-4" />
          Create Offer
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {offers.map(o => (
          <Card key={o.id} className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <Tag className="h-5 w-5 text-orange-500" />
                <span className="font-mono font-bold text-gray-800 text-sm">{o.code}</span>
              </div>
              <Badge variant={o.active ? "success" : "default"}>{o.active ? "Active" : "Inactive"}</Badge>
            </div>
            <div className="font-semibold text-gray-900 mb-1">{o.title}</div>
            <div className="text-sm text-gray-500 mb-3">
              {o.type === "FLAT" ? `₹${o.discount} flat off` : `${o.discount}% off`} · {o.category}
              {o.validTo && <span> · Valid till {o.validTo}</span>}
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant={o.active ? "ghost" : "outline"} onClick={() => toggle(o.id)}>
                {o.active ? "Deactivate" : "Activate"}
              </Button>
              <button onClick={() => remove(o.id)} className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title="Create New Offer" size="md">
        <div className="space-y-4">
          <Input label="Coupon Code" placeholder="e.g. SUMMER50" value={form.code} onChange={e => setForm({ ...form, code: e.target.value.toUpperCase() })} />
          <Input label="Title" placeholder="Short description" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Discount Value" type="number" placeholder="500" value={form.discount} onChange={e => setForm({ ...form, discount: e.target.value })} />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                <option value="FLAT">Flat Amount</option>
                <option value="PERCENTAGE">Percentage</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                {["ALL", "FLIGHT", "HOTEL", "TRAIN", "BUS"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <Input label="Valid Till" type="date" value={form.validTo} onChange={e => setForm({ ...form, validTo: e.target.value })} />
          </div>
          <div className="flex gap-3 pt-1">
            <Button variant="ghost" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={save}>Create Offer</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
