"use client";
import { useState } from "react";
import { Camera, Mail, Phone, MapPin, Calendar, User, Globe, Edit2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/index";

const GENDERS = ["Male", "Female", "Other", "Prefer not to say"];
const NATIONALITIES = ["Indian", "American", "British", "Australian", "Canadian", "Other"];

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name:        user?.name        ?? "Traveller",
    email:       user?.email       ?? "",
    phone:       user?.phone       ?? "",
    dob:         "1990-01-15",
    gender:      "Male",
    address:     "123, MG Road",
    city:        "Mumbai",
    state:       "Maharashtra",
    pincode:     "400001",
    nationality: "Indian",
  });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const save = () => {
    setUser({ ...user!, name: form.name, email: form.email, phone: form.phone });
    setEditing(false);
    toast.success("Profile updated!");
  };

  const initials = form.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold text-gray-900">My Profile</h1>
        {!editing ? (
          <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
            <Edit2 className="mr-1.5 h-3.5 w-3.5" /> Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button size="sm" onClick={save}><Check className="mr-1.5 h-3.5 w-3.5" /> Save</Button>
            <Button variant="ghost" size="sm" onClick={() => setEditing(false)}><X className="mr-1.5 h-3.5 w-3.5" /> Cancel</Button>
          </div>
        )}
      </div>

      {/* Avatar + name card */}
      <div className="flex items-center gap-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="relative shrink-0">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-orange-500 text-2xl font-bold text-white">
            {initials}
          </div>
          <button className="absolute bottom-0 right-0 grid h-7 w-7 place-items-center rounded-full border border-gray-200 bg-white shadow-sm hover:bg-gray-50">
            <Camera className="h-3.5 w-3.5 text-gray-600" />
          </button>
        </div>
        <div>
          <div className="text-xl font-bold text-gray-900">{form.name}</div>
          <div className="text-sm text-gray-500">{form.email || form.phone}</div>
          <div className="mt-1 flex gap-4 text-xs text-gray-400">
            <span>Wallet: <strong className="text-gray-700">₹{user?.walletBalance?.toLocaleString() ?? "0"}</strong></span>
            <span>Points: <strong className="text-gray-700">{user?.rewardPoints?.toLocaleString() ?? "0"}</strong></span>
          </div>
        </div>
      </div>

      {/* Personal Info */}
      <Section title="Personal Information">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field editing={editing} label="Full Name" value={form.name} icon={User}
            onChange={(v) => set("name", v)} />
          <Field editing={editing} label="Date of Birth" value={form.dob} icon={Calendar}
            type="date" onChange={(v) => set("dob", v)} />
          <SelectField editing={editing} label="Gender" value={form.gender} options={GENDERS}
            icon={User} onChange={(v) => set("gender", v)} />
          <SelectField editing={editing} label="Nationality" value={form.nationality} options={NATIONALITIES}
            icon={Globe} onChange={(v) => set("nationality", v)} />
        </div>
      </Section>

      {/* Contact Info */}
      <Section title="Contact Information">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field editing={editing} label="Email Address" value={form.email} icon={Mail}
            type="email" onChange={(v) => set("email", v)} />
          <Field editing={editing} label="Mobile Number" value={form.phone} icon={Phone}
            type="tel" onChange={(v) => set("phone", v)} />
        </div>
      </Section>

      {/* Address */}
      <Section title="Address">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field editing={editing} label="Street Address" value={form.address} icon={MapPin}
              onChange={(v) => set("address", v)} />
          </div>
          <Field editing={editing} label="City" value={form.city} icon={MapPin}
            onChange={(v) => set("city", v)} />
          <Field editing={editing} label="State" value={form.state} icon={MapPin}
            onChange={(v) => set("state", v)} />
          <Field editing={editing} label="PIN Code" value={form.pincode} icon={MapPin}
            onChange={(v) => set("pincode", v)} />
        </div>
      </Section>
    </div>
  );
}

// ── Reusable sub-components ───────────────────────────────────
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h2 className="mb-5 font-heading text-base font-semibold text-gray-800">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, value, icon: Icon, editing, type = "text", onChange }: {
  label: string; value: string; icon: React.ElementType;
  editing: boolean; type?: string; onChange: (v: string) => void;
}) {
  return editing ? (
    <Input label={label} type={type} value={value} onChange={(e) => onChange(e.target.value)}
      leftIcon={<Icon className="h-4 w-4" />} />
  ) : (
    <div>
      <div className="mb-1 text-xs font-medium text-gray-400">{label}</div>
      <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
        <Icon className="h-4 w-4 shrink-0 text-gray-400" />
        {value || <span className="text-gray-300">Not set</span>}
      </div>
    </div>
  );
}

function SelectField({ label, value, options, icon: Icon, editing, onChange }: {
  label: string; value: string; options: string[]; icon: React.ElementType;
  editing: boolean; onChange: (v: string) => void;
}) {
  return editing ? (
    <div>
      <label className="mb-1 block text-xs font-medium text-gray-500">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <select value={value} onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#087bf4]">
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
    </div>
  ) : (
    <div>
      <div className="mb-1 text-xs font-medium text-gray-400">{label}</div>
      <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
        <Icon className="h-4 w-4 shrink-0 text-gray-400" />
        {value}
      </div>
    </div>
  );
}
