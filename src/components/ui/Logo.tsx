import React from "react";

interface LogoProps {
  variant?: "full" | "icon";
  size?: "sm" | "md" | "lg";
  white?: boolean;
  className?: string;
}

export function Logo({ variant = "full", size = "md", white = false, className = "" }: LogoProps) {
  const sizes = { sm: 28, md: 36, lg: 48 };
  const iconSize = sizes[size];

  const textColor = white ? "#ffffff" : "#1e3a5f";
  const subTextColor = white ? "rgba(255,255,255,0.8)" : "#64748b";

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Icon */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background circle */}
        <circle cx="24" cy="24" r="24" fill="#f97316" />
        {/* Airplane silhouette */}
        <path
          d="M38 20l-6-2-4-8-2 1 2 7-8-2-2-4-2 1 1 5-3-1v3l3-1-1 5 2 1 2-4 8-2-2 7 2 1 4-8 6-2v-2z"
          fill="white"
          opacity="0.95"
        />
        {/* Underline / runway */}
        <rect x="8" y="34" width="32" height="2.5" rx="1.25" fill="white" opacity="0.6" />
      </svg>

      {/* Text */}
      {variant === "full" && (
        <div className="flex flex-col leading-none">
          <span
            style={{ color: textColor, fontFamily: "var(--font-poppins, sans-serif)" }}
            className={`font-bold tracking-tight ${size === "lg" ? "text-2xl" : size === "md" ? "text-xl" : "text-base"}`}
          >
            Siddharth
          </span>
          <span
            style={{ color: subTextColor, fontFamily: "var(--font-poppins, sans-serif)" }}
            className={`font-medium tracking-widest uppercase ${size === "lg" ? "text-xs" : "text-[10px]"}`}
          >
            Travels
          </span>
        </div>
      )}
    </div>
  );
}

export function LogoSVGFile() {
  return (
    <svg
      width="200"
      height="60"
      viewBox="0 0 200 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="30" cy="30" r="28" fill="#f97316" />
      <path
        d="M44 26l-6-2-4-8-2 1 2 7-8-2-2-4-2 1 1 5-3-1v3l3-1-1 5 2 1 2-4 8-2-2 7 2 1 4-8 6-2v-2z"
        fill="white"
      />
      <rect x="10" y="44" width="38" height="3" rx="1.5" fill="white" opacity="0.6" />
      <text
        x="68"
        y="28"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="18"
        fill="#1e3a5f"
      >
        Siddharth
      </text>
      <text
        x="69"
        y="46"
        fontFamily="system-ui, sans-serif"
        fontWeight="500"
        fontSize="11"
        letterSpacing="3"
        fill="#64748b"
      >
        TRAVELS
      </text>
    </svg>
  );
}
