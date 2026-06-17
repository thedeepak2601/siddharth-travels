"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useAuthStore } from "@/store/index";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);

  const [mode, setMode] = useState<"mobile" | "email">("mobile");
  const [value, setValue] = useState("");
  const [step, setStep] = useState<"input" | "otp">("input");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const isValid = mode === "mobile"
    ? /^\d{10}$/.test(value.trim())
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleContinue = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setStep("otp");
    toast.success("OTP sent successfully!");
  };

  const handleOtpChange = (i: number, val: string) => {
    const digit = val.replace(/\D/, "").slice(-1);
    const next = [...otp];
    next[i] = digit;
    setOtp(next);
    if (digit && i < 5) otpRefs.current[i + 1]?.focus();
  };

  const handleOtpKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus();
  };

  const handleVerify = async () => {
    if (otp.join("").length < 6) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setUser({
      id: "u1", name: "Traveller",
      email: mode === "email" ? value : "user@siddharthtravels.com",
      phone: mode === "mobile" ? value : undefined,
      role: "USER", walletBalance: 2450, rewardPoints: 1250,
    });
    toast.success("Login successful!");
    router.push("/dashboard");
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Logo size="lg" />
        </div>
        <div className="overflow-hidden rounded-[4px] bg-white shadow-lg">
          {/* Title bar */}
          <div className="relative border-b border-gray-200 py-4 text-center text-lg font-semibold text-gray-900">
            Log In
            <Link href="/" className="absolute right-4 top-4 rounded-full p-1 text-gray-400 hover:bg-gray-100">
              <X className="h-5 w-5" />
            </Link>
          </div>

          <div className="px-8 py-8 text-center">
            {step === "input" ? (
              <>
                <h2 className="font-heading text-2xl font-bold text-gray-900">Welcome to Siddharth Travels</h2>
                <p className="mx-auto mt-3 max-w-[310px] text-base leading-6 text-gray-600">
                  Get started to enjoy a seamless travel planning experience
                </p>

                <div className="mt-8 flex items-center gap-6 text-left text-sm text-gray-700">
                  {(["mobile", "email"] as const).map((m) => (
                    <label key={m} className="flex cursor-pointer items-center gap-2">
                      <input type="radio" name="mode" checked={mode === m}
                        onChange={() => { setMode(m); setValue(""); }}
                        className="h-5 w-5 accent-[#ff6d22]" />
                      {m === "mobile" ? "Mobile no." : "email"}
                    </label>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-3 border-b-2 border-gray-200 pb-2 text-left focus-within:border-[#087bf4]">
                  {mode === "mobile" && (
                    <span className="flex shrink-0 items-center gap-1 text-base font-medium text-gray-700">
                      +91 <ChevronDown className="h-4 w-4 text-gray-400" />
                    </span>
                  )}
                  <input
                    type={mode === "mobile" ? "tel" : "email"}
                    inputMode={mode === "mobile" ? "numeric" : "email"}
                    value={value}
                    onChange={(e) => setValue(mode === "mobile" ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value)}
                    className="min-w-0 flex-1 text-lg outline-none placeholder:text-gray-400"
                    placeholder={mode === "mobile" ? "Mobile number" : "Email address"}
                    autoFocus
                  />
                </div>

                <button type="button" disabled={!isValid || loading} onClick={handleContinue}
                  className="mt-8 h-14 w-full rounded-[4px] bg-[#ff6d15] text-sm font-bold tracking-widest text-white transition hover:bg-[#ea580c] disabled:cursor-not-allowed disabled:bg-gray-300">
                  {loading ? "SENDING OTP…" : "CONTINUE"}
                </button>

                <p className="mt-6 text-left text-xs leading-5 text-gray-500">
                  By logging in or signing up you are agreeing to Siddharth Travels&apos; Privacy Policy &amp; Terms of Use
                </p>
                <p className="mt-3 text-left text-xs leading-5 text-gray-400">
                  This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
                </p>
                <p className="mt-6 text-sm text-gray-500">
                  New user?{" "}
                  <Link href="/auth/signup" className="font-semibold text-[#087bf4] hover:underline">
                    Create Account
                  </Link>
                </p>
              </>
            ) : (
              <>
                <h2 className="font-heading text-2xl font-bold text-gray-900">Verify OTP</h2>
                <p className="mt-3 text-base text-gray-600">
                  Enter the 6-digit OTP sent to{" "}
                  <span className="font-semibold text-gray-900">
                    {mode === "mobile" ? `+91 ${value}` : value}
                  </span>
                </p>

                <div className="mt-8 flex justify-center gap-3">
                  {otp.map((d, i) => (
                    <input key={i}
                      ref={(el) => { otpRefs.current[i] = el; }}
                      maxLength={1} value={d}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      className="h-13 w-11 rounded-lg border-2 border-gray-200 text-center text-xl font-bold outline-none focus:border-[#087bf4] transition-colors"
                    />
                  ))}
                </div>

                <button type="button" disabled={otp.join("").length < 6 || loading} onClick={handleVerify}
                  className="mt-8 h-14 w-full rounded-[4px] bg-[#ff6d15] text-sm font-bold tracking-widest text-white transition hover:bg-[#ea580c] disabled:cursor-not-allowed disabled:bg-gray-300">
                  {loading ? "VERIFYING…" : "VERIFY & LOGIN"}
                </button>

                <button onClick={() => { setStep("input"); setOtp(["","","","","",""]); }}
                  className="mt-4 text-sm text-gray-500 hover:text-gray-700">
                  ← Change {mode === "mobile" ? "number" : "email"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
