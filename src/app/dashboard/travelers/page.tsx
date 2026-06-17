"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Plus, Trash2, Edit2 } from "lucide-react";
import toast from "react-hot-toast";

interface Traveler {
  id: string;
  name: string;
  dob: string;
  gender: string;
  nationality: string;
  passportNo?: string;
}

const defaultTravelers: Traveler[] = [
  { id: "1", name: "John Doe", dob: "1990-01-15", gender: "Male", nationality: "Indian" },
  { id: "2", name: "Jane Doe", dob: "1992-05-20", gender: "Female", nationality: "Indian" },
];

const emptyForm = { name: "", dob: "", gender: "Male", nationality: "Indian", passportNo: "" };

export default function TravelersPage() {
  const [travelers, setTravelers] = useState<Traveler[]>(defaultTravelers);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);

  const save = () => {
    if (!form.name || !form.dob) return toast.error("Name and date of birth are required");
    if (editId) {
      setTravelers(prev => prev.map(t => t.id === editId ? { ...form, id: editId } : t));
      toast.success("Traveler updated!");
    } else {
      setTravelers(prev => [...prev, { ...form, id: Date.now().toString() }]);
      toast.success("Traveler added!");
    }
    setShowModal(false);
    setForm(emptyForm);
    setEditId(null);
  };

  const edit = (t: Traveler) => {
    setForm({ name: t.name, dob: t.dob, gender: t.gender, nationality: t.nationality, passportNo: t.passportNo || "" });
    setEditId(t.id);
    setShowModal(true);
  };

  const remove = (id: string) => {
    setTravelers(prev => prev.filter(t => t.id !== id));
    toast.success("Traveler removed");
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-heading font-bold text-2xl text-gray-900">Saved Travelers</h1>
        <Button size="sm" onClick={() => { setForm(emptyForm); setEditId(null); setShowModal(true); }}>
          <Plus className="h-4 w-4" />
          Add Traveler
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {travelers.map((t) => (
          <Card key={t.id} className="p-5">
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm flex-shrink-0">
                {t.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900">{t.name}</div>
                <div className="text-xs text-gray-400 mt-1 space-y-0.5">
                  <div>{t.gender} · {t.nationality}</div>
                  <div>DOB: {t.dob}</div>
                  {t.passportNo && <div>Passport: {t.passportNo}</div>}
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => edit(t)} className="p-1.5 text-gray-400 hover:text-blue-600 transition-colors">
                  <Edit2 className="h-4 w-4" />
                </button>
                <button onClick={() => remove(t.id)} className="p-1.5 text-gray-400 hover:text-red-600 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title={editId ? "Edit Traveler" : "Add Traveler"} size="md">
        <div className="space-y-4">
          <Input label="Full Name" placeholder="As on ID proof" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Date of Birth" type="date" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <select className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <Input label="Nationality" placeholder="Indian" value={form.nationality} onChange={e => setForm({ ...form, nationality: e.target.value })} />
          <Input label="Passport Number (optional)" placeholder="For international travel" value={form.passportNo} onChange={e => setForm({ ...form, passportNo: e.target.value })} />
          <div className="flex gap-3 pt-2">
            <Button variant="ghost" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button className="flex-1" onClick={save}>{editId ? "Update" : "Add"} Traveler</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
