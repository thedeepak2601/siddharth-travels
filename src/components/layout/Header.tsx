"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Bed, Bus, ChevronDown, CircleUserRound, Heart, Headphones,
  LogOut, Menu, Plane, Sparkles, Ticket, TrainFront, User, WalletCards, X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/index";

const navItems = [
  { label: "Flights", href: "/flights", icon: Plane, img: "/images/tab-flight.svg" },
  { label: "Hotels", href: "/hotels", icon: Bed, img: "/images/tab-hotel.svg" },
  { label: "Trains", href: "/trains", icon: TrainFront, img: "/images/tab-train.svg" },
  { label: "Buses", href: "/buses", icon: Bus, img: "/images/tab-bus.svg" },
];

// ── Brand logo ────────────────────────────────────────────────
function BrandLogo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2">
      <div className="relative h-12 w-12 overflow-hidden rounded-full">
        <Image src="/logo.png" alt="Siddharth Travels" fill sizes="48px" className="object-contain" priority />
      </div>
      <div className="hidden flex-col leading-none sm:flex">
        <span className="text-lg font-bold tracking-tight text-[#1e3a5f]">Siddharth</span>
        <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">Travels</span>
      </div>
    </Link>
  );
}

// ── Nav ───────────────────────────────────────────────────────
function ProductNav() {
  const pathname = usePathname();
  return (
    <nav className="hidden items-center gap-1 md:flex">
      {navItems.map(({ label, href, icon: Icon, img }) => {
        const active = pathname === href || (href !== "/" && pathname.startsWith(href));
        return (
          <Link key={href} href={href}
            className={cn("group relative flex h-[64px] items-center gap-2 px-2 text-[16px] font-semibold text-gray-600", active && "text-gray-950")}>
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white">
              <Image src={img} alt={label} fill sizes="40px" className={cn("object-contain transition-opacity duration-200", active ? "opacity-0" : "opacity-100")} />
              <Icon className={cn("absolute inset-0 m-auto h-5 w-5 text-[#f97316] transition-opacity duration-200", active ? "opacity-100" : "opacity-0")} />
            </span>
            <span>{label}</span>
            {active && <span className="absolute bottom-0 left-0 right-0 mx-auto h-1 w-[86%] rounded-full bg-[#087bf4]" />}
          </Link>
        );
      })}
    </nav>
  );
}

// ── Login Modal ───────────────────────────────────────────────
function LoginModal({ onClose }: { onClose: () => void }) {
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
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] bg-slate-900/40 backdrop-blur-[1px]" onClick={onClose}>
      <div className="mx-auto mt-16 w-[min(92vw,560px)] overflow-hidden rounded-[4px] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="relative border-b border-gray-200 py-4 text-center text-lg font-semibold">
          Log In
          <button onClick={onClose} className="absolute right-4 top-4 rounded-full p-1 text-gray-500 hover:bg-gray-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-8 py-8 text-center">
          {step === "input" ? (
            <>
              <h2 className="font-heading text-2xl font-bold text-gray-900">Welcome to Siddharth Travels</h2>
              <p className="mx-auto mt-3 max-w-[310px] text-base leading-6 text-gray-600">
                Get started to enjoy a seamless travel planning experience
              </p>

              {/* Mode toggle */}
              <div className="mt-8 flex items-center gap-6 text-left text-sm text-gray-700">
                {(["mobile", "email"] as const).map((m) => (
                  <label key={m} className="flex cursor-pointer items-center gap-2">
                    <input type="radio" name="loginMode" checked={mode === m}
                      onChange={() => { setMode(m); setValue(""); }}
                      className="h-5 w-5 accent-[#ff6d22]" />
                    {m === "mobile" ? "Mobile no." : "email"}
                  </label>
                ))}
              </div>

              {/* Input */}
              <div className="mt-6 flex items-center gap-3 border-b-2 border-gray-200 pb-2 text-left focus-within:border-[#087bf4]">
                {mode === "mobile" && (
                  <span className="flex items-center gap-1 text-base font-medium text-gray-700">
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
                {loading ? "SENDING OTP..." : "CONTINUE"}
              </button>

              <p className="mt-6 text-left text-xs leading-5 text-gray-500">
                By logging in or signing up you are agreeing to Siddharth Travels&apos; Privacy Policy &amp; Terms of Use
              </p>
              <p className="mt-3 text-left text-xs leading-5 text-gray-400">
                This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
              </p>
              <p className="mt-5 text-sm text-gray-500">
                New user?{" "}
                <Link href="/auth/signup" onClick={onClose} className="font-semibold text-[#087bf4] hover:underline">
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

              {/* OTP boxes */}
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
                {loading ? "VERIFYING..." : "VERIFY & LOGIN"}
              </button>

              <button onClick={() => { setStep("input"); setOtp(["", "", "", "", "", ""]); }}
                className="mt-4 text-sm text-gray-500 hover:text-gray-700">
                ← Change {mode === "mobile" ? "number" : "email"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ── User Dropdown ─────────────────────────────────────────────
function UserDropdown({ onClose }: { onClose: () => void }) {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  const initials = user?.name?.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase() ?? "U";

  return (
    <div ref={ref} className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl">
      {/* User info */}
      <div className="bg-[#1e3a5f] p-4">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange-500 text-sm font-bold text-white">
            {initials}
          </div>
          <div className="min-w-0">
            <div className="truncate font-semibold text-white">{user?.name}</div>
            <div className="truncate text-xs text-blue-200">{user?.email ?? user?.phone}</div>
          </div>
        </div>
        <div className="mt-3 flex gap-3">
          <div className="flex-1 rounded-lg bg-white/10 px-3 py-2 text-center">
            <div className="text-sm font-bold text-white">₹{user?.walletBalance?.toLocaleString()}</div>
            <div className="text-[10px] text-blue-200">Wallet</div>
          </div>
          <div className="flex-1 rounded-lg bg-white/10 px-3 py-2 text-center">
            <div className="text-sm font-bold text-white">{user?.rewardPoints?.toLocaleString()}</div>
            <div className="text-[10px] text-blue-200">Points</div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="py-1">
        {[
          { label: "My Profile", href: "/dashboard/profile", icon: User },
          { label: "My Bookings", href: "/dashboard/bookings", icon: Ticket },
          { label: "Wallet", href: "/dashboard/wallet", icon: WalletCards },
          { label: "Wishlist", href: "/dashboard/wishlist", icon: Heart },
        ].map(({ label, href, icon: Icon }) => (
          <Link key={href} href={href} onClick={onClose}
            className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">
            <Icon className="h-4 w-4 text-gray-400" />
            {label}
          </Link>
        ))}
        <hr className="my-1 border-gray-100" />
        <button
          onClick={() => { logout(); onClose(); router.push("/"); }}
          className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50">
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    </div>
  );
}

// ── Header ────────────────────────────────────────────────────
export function Header() {
  const { isLoggedIn, user } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showStickyNav, setShowStickyNav] = useState(false);

  const initials = user?.name?.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase() ?? "U";

  useEffect(() => {
    const handleScroll = () => setShowStickyNav(window.scrollY > 64);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="relative sticky top-0 z-50 border-b border-gray-200 bg-white shadow-[0_4px_14px_rgba(15,23,42,0.14)]">
        <div className="mx-auto grid h-[70px] max-w-[1600px] grid-cols-[auto_1fr_auto] items-center gap-4 px-4 sm:px-6 lg:px-10">
          <BrandLogo />

          <div className={cn(
            "hidden justify-center transition-opacity duration-300 md:flex",
            showStickyNav ? "opacity-100" : "pointer-events-none opacity-0"
          )}>
            <ProductNav />
          </div>

          <div className="hidden items-center gap-6 text-[15px] font-medium text-gray-900 md:flex">
            <Link href="/admin/offers" className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900">
              <Sparkles className="h-4 w-4" /> Offers
            </Link>
            <Link href="/contact" className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900">
              <Headphones className="h-4 w-4" /> Help
            </Link>

            {isLoggedIn ? (
              <div className="relative">
                <button onClick={() => setDropdownOpen((o) => !o)}
                  className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1.5 hover:bg-gray-50">
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-orange-500 text-xs font-bold text-white">
                    {initials}
                  </div>
                  <span className="max-w-[100px] truncate text-sm font-semibold">{user?.name}</span>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </button>
                {dropdownOpen && <UserDropdown onClose={() => setDropdownOpen(false)} />}
              </div>
            ) : (
              <button onClick={() => setLoginOpen(true)} className="flex items-center gap-2">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#dcebff]">
                  <CircleUserRound className="h-5 w-5 text-[#087bf4]" />
                </span>
                <span className="text-sm font-semibold">Log in / Sign up</span>
              </button>
            )}
          </div>

          <button aria-label="Open menu" className="rounded-lg p-2 text-gray-700 md:hidden"
            onClick={() => setMobileOpen((o) => !o)}>
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-3 md:hidden">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map(({ label, href, icon: Icon }) => (
                <Link key={href} href={href}
                  className="flex items-center gap-2 rounded-lg border border-gray-100 px-3 py-3 font-semibold"
                  onClick={() => setMobileOpen(false)}>
                  <Icon className="h-5 w-5 text-[#087bf4]" />
                  {label}
                </Link>
              ))}
              {isLoggedIn ? (
                <Link href="/dashboard/profile"
                  className="col-span-2 flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-3 font-semibold"
                  onClick={() => setMobileOpen(false)}>
                  <User className="h-5 w-5 text-[#087bf4]" />
                  My Profile
                </Link>
              ) : (
                <button
                  className="col-span-2 flex items-center justify-center gap-2 rounded-lg bg-[#ff6d15] px-3 py-3 font-semibold text-white"
                  onClick={() => { setMobileOpen(false); setLoginOpen(true); }}>
                  <WalletCards className="h-5 w-5" />
                  Log in / Sign up
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      <a
        href="https://api.whatsapp.com/send?phone=917303900910"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-xl shadow-slate-900/20 transition hover:bg-[#1ebe57]"
        aria-label="Chat on WhatsApp">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path d="M20.52 3.48A11.92 11.92 0 0012 1.01a11.9 11.9 0 00-10.6 6.3 11.4 11.4 0 00-1 5.35 11.74 11.74 0 001.7 5.76L1 23l5.84-1.53a11.84 11.84 0 005.16 1.22h.01c3.17 0 6.15-1.24 8.39-3.5a11.8 11.8 0 003.5-8.4 11.86 11.86 0 00-3.4-8.4zm-8 15.24a9.7 9.7 0 01-4.93-1.33l-.35-.21-3.47.91.94-3.4-.23-.36A9.7 9.7 0 014.6 6.48 9.74 9.74 0 0112 2.74c2.6 0 5.05 1.01 6.88 2.84a9.73 9.73 0 012.86 6.88 9.7 9.7 0 01-2.85 6.86 9.7 9.7 0 01-6.87 2.86zm5.3-7.5c-.29-.14-1.7-.84-1.96-.94-.26-.1-.45-.14-.64.14-.2.29-.8.94-.98 1.13-.18.2-.35.22-.64.07-.29-.14-1.23-.45-2.35-1.45-.87-.77-1.45-1.72-1.62-2.01-.17-.29-.02-.45.12-.6.12-.12.29-.31.44-.47.14-.14.19-.24.29-.4.1-.16.05-.3-.02-.43-.07-.14-.64-1.54-.88-2.12-.23-.55-.46-.48-.64-.49-.17-.01-.36-.01-.55-.01-.19 0-.5.07-.76.35-.25.28-.97.95-.97 2.32 0 1.37 1 2.7 1.15 2.89.14.2 1.98 3.05 4.8 4.27.67.29 1.19.46 1.6.59.67.22 1.28.19 1.76.11.54-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.27-.19-.57-.33z" />
          </svg>
        </span>
        <span className="font-semibold">WhatsApp</span>
      </a>

      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} />}
    </>
  );
}
