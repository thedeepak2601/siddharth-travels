"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Wallet, Plus, ArrowDownLeft, ArrowUpRight, Gift } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import toast from "react-hot-toast";

const transactions = [
  { id: "T001", type: "CREDIT", desc: "Flight booking refund", amount: 1500, date: "10 Dec 2024" },
  { id: "T002", type: "DEBIT", desc: "Hotel booking - Taj Mumbai", amount: 2000, date: "08 Dec 2024" },
  { id: "T003", type: "CREDIT", desc: "Added money to wallet", amount: 5000, date: "01 Dec 2024" },
  { id: "T004", type: "DEBIT", desc: "Flight - DEL to BOM", amount: 3500, date: "25 Nov 2024" },
  { id: "T005", type: "CREDIT", desc: "Cashback - IndiGo offer", amount: 250, date: "20 Nov 2024" },
];

export default function WalletPage() {
  const [amount, setAmount] = useState("");
  const balance = 2450;
  const rewardPoints = 1250;

  return (
    <div className="space-y-6">
      <h1 className="font-heading font-bold text-2xl text-gray-900">My Wallet</h1>

      {/* Balance cards */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="p-6 bg-gradient-to-br from-secondary to-blue-800 text-white border-0">
          <div className="flex items-center gap-2 mb-1">
            <Wallet className="h-5 w-5 opacity-80" />
            <span className="text-sm text-blue-200">Wallet Balance</span>
          </div>
          <div className="font-heading font-bold text-3xl">{formatCurrency(balance)}</div>
          <p className="text-xs text-blue-300 mt-1">Available for travel bookings</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-orange-500 to-red-500 text-white border-0">
          <div className="flex items-center gap-2 mb-1">
            <Gift className="h-5 w-5 opacity-80" />
            <span className="text-sm text-orange-100">Reward Points</span>
          </div>
          <div className="font-heading font-bold text-3xl">{rewardPoints.toLocaleString()}</div>
          <p className="text-xs text-orange-200 mt-1">≈ {formatCurrency(rewardPoints * 0.25)} value</p>
        </Card>
      </div>

      {/* Add money */}
      <Card className="p-6">
        <h2 className="font-heading font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Plus className="h-5 w-5 text-primary-500" />
          Add Money to Wallet
        </h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {[500, 1000, 2000, 5000].map(amt => (
            <button
              key={amt}
              onClick={() => setAmount(String(amt))}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${amount === String(amt) ? "bg-primary-50 border-primary-400 text-primary-700" : "border-gray-200 text-gray-700 hover:border-gray-300"}`}
            >
              {formatCurrency(amt)}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <Input
            placeholder="Enter amount"
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            className="flex-1"
          />
          <Button onClick={() => toast.success("Payment gateway integration required")}>
            Add Money
          </Button>
        </div>
      </Card>

      {/* Transactions */}
      <Card>
        <div className="p-5 border-b border-gray-50">
          <h2 className="font-heading font-semibold text-gray-900">Transaction History</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {transactions.map(({ id, type, desc, amount, date }) => (
            <div key={id} className="flex items-center gap-4 p-4">
              <div className={`h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 ${type === "CREDIT" ? "bg-green-100" : "bg-red-100"}`}>
                {type === "CREDIT"
                  ? <ArrowDownLeft className="h-4 w-4 text-green-600" />
                  : <ArrowUpRight className="h-4 w-4 text-red-600" />
                }
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{desc}</div>
                <div className="text-xs text-gray-400">{date} · {id}</div>
              </div>
              <div className={`font-semibold ${type === "CREDIT" ? "text-green-600" : "text-red-600"}`}>
                {type === "CREDIT" ? "+" : "-"}{formatCurrency(amount)}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
