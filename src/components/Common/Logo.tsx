import React from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

const Logo = ({ className, iconClassName, textClassName }: LogoProps) => {
  return (
    <span
      className={cn("brand-logo inline-flex items-center gap-2", className)}
      aria-label={siteConfig.brand.name}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("brand-logo__icon shrink-0 text-[#1206b0]", iconClassName)}
        aria-hidden
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1" />
        <path d="M4 18l-1 -5h18l-2 4" />
        <path d="M5 13v-6h8l4 6" />
        <path d="M7 7v-4h-1" />
      </svg>
      <span
        className={cn(
          "brand-logo__text font-sans whitespace-nowrap text-[#1206b0] font-bold tracking-[-0.03em]",
          textClassName
        )}
      >
        {siteConfig.brand.name}
      </span>
    </span>
  );
};

export default Logo;
