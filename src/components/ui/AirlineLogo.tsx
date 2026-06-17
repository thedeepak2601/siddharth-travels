import { cn } from "@/lib/utils";
import type { AirlineInfo } from "@/lib/airlines";

export function AirlineLogo({ airline, size = "md", className }: { airline: AirlineInfo; size?: "sm" | "md" | "lg"; className?: string }) {
  const sizes = {
    sm: "h-11 w-14 text-[8px]",
    md: "h-16 w-20 text-[10px]",
    lg: "h-28 w-44 text-sm",
  };

  return (
    <span className={cn("relative inline-grid place-items-center", sizes[size], className)} aria-label={`${airline.name} logo`}>
      <span
        className="absolute bottom-1 left-1/2 h-[76%] w-[62%] -translate-x-1/2 skew-x-[-14deg] rounded-tl-[70%] rounded-tr-lg rounded-bl-sm shadow-sm"
        style={{
          background: `linear-gradient(135deg, ${airline.brand}, ${airline.accent})`,
        }}
      />
      <span className="absolute bottom-[18%] left-[30%] h-[36%] w-[58%] skew-x-[-22deg] rounded-br-[80%] bg-white/20" />
      <span className="relative z-10 max-w-[86%] text-center font-heading font-extrabold leading-none text-white drop-shadow-sm">
        {airline.logoText}
      </span>
    </span>
  );
}
