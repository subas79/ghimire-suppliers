import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showDescriptor?: boolean;
}

export function BrandLogo({
  variant = "dark",
  showDescriptor = false,
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className="inline-flex flex-col items-start select-none">
      <div
        className={
          isLight
            ? "inline-flex items-center rounded-xl bg-white px-3 py-1 shadow-xs"
            : "inline-flex items-center"
        }
      >
        <Image
          src="/images/Ghimire Suppliers Logo with Cube Emblem.png"
          alt="Ghimire Suppliers"
          width={1774}
          height={887}
          priority
          className={
            isLight
              ? "h-14 w-auto object-contain"
              : "h-14 w-auto sm:h-16 object-contain"
          }
        />
      </div>

      {showDescriptor && (
        <span
          className={`mt-2.5 text-xs font-medium tracking-wide ${
            isLight ? "text-slate-300" : "text-[#52606D]"
          }`}
        >
          Hotel | Restaurant | Café Supplies
        </span>
      )}
    </div>
  );
}
