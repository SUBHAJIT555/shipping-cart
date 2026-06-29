import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const candyButtonClassName = cn(
  "relative inline-flex items-center justify-center text-white font-semibold text-base leading-[22px] tracking-[0.02em]",
  "px-9 py-3 rounded-xl cursor-pointer transition-all duration-200 ease-out",
  "border border-[#54A1FD] bg-[radial-gradient(95%_60%_at_50%_75%,#005FD6_0%,#209BFF_100%)]",
  "shadow-[0px_4px_48px_-12px_#1187FF,inset_0px_1px_8px_-4px_#FFFFFF]",
  "active:scale-95 active:rotate-1",
  "after:absolute after:top-[1px] after:right-[10%] after:w-[60%] after:h-[1px]",
  "after:bg-gradient-to-r after:from-transparent after:via-white/50 after:to-transparent",
  "hover:brightness-110",
  "disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-65",
  "disabled:saturate-50 disabled:shadow-none disabled:active:scale-100 disabled:hover:brightness-100"
);

export const candyButtonSuccessClassName = cn(
  "relative inline-flex items-center justify-center text-white font-semibold text-base leading-[22px] tracking-[0.02em]",
  "px-9 py-3 rounded-xl cursor-pointer transition-all duration-200 ease-out",
  "border border-[#4ADE80] bg-[radial-gradient(95%_60%_at_50%_75%,#15803D_0%,#22C55E_100%)]",
  "shadow-[0px_4px_48px_-12px_#22C55E,inset_0px_1px_8px_-4px_#FFFFFF]",
  "active:scale-95",
  "after:absolute after:top-[1px] after:right-[10%] after:w-[60%] after:h-[1px]",
  "after:bg-gradient-to-r after:from-transparent after:via-white/50 after:to-transparent",
  "hover:brightness-105",
  "disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-65",
  "disabled:saturate-50 disabled:shadow-none disabled:active:scale-100 disabled:hover:brightness-100"
);

export const candyButtonDangerClassName = cn(
  "relative inline-flex items-center justify-center text-white font-semibold text-base leading-[22px] tracking-[0.02em]",
  "px-9 py-3 rounded-xl cursor-pointer transition-all duration-200 ease-out",
  "border border-[#F87171] bg-[radial-gradient(95%_60%_at_50%_75%,#B91C1C_0%,#EF4444_100%)]",
  "shadow-[0px_4px_48px_-12px_#EF4444,inset_0px_1px_8px_-4px_#FFFFFF]",
  "active:scale-95",
  "after:absolute after:top-[1px] after:right-[10%] after:w-[60%] after:h-[1px]",
  "after:bg-gradient-to-r after:from-transparent after:via-white/50 after:to-transparent",
  "hover:brightness-105",
  "disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-65",
  "disabled:saturate-50 disabled:shadow-none disabled:active:scale-100 disabled:hover:brightness-100"
);

const candyVariantClassName = (
  variant: "default" | "success" | "danger" = "default"
) => {
  if (variant === "success") return candyButtonSuccessClassName;
  if (variant === "danger") return candyButtonDangerClassName;
  return candyButtonClassName;
};

export const candyIconClassName = cn(
  "relative inline-flex items-center justify-center shrink-0",
  "w-12 h-12 rounded-xl",
  "border border-[#54A1FD] bg-[radial-gradient(95%_60%_at_50%_75%,#005FD6_0%,#209BFF_100%)]",
  "shadow-[0px_4px_24px_-8px_#1187FF,inset_0px_1px_8px_-4px_#FFFFFF]",
  "after:absolute after:top-[1px] after:right-[10%] after:w-[60%] after:h-[1px]",
  "after:bg-gradient-to-r after:from-transparent after:via-white/50 after:to-transparent"
);

export const candyIconSuccessClassName = cn(
  "relative inline-flex items-center justify-center shrink-0",
  "w-12 h-12 rounded-xl",
  "border border-[#4ADE80] bg-[radial-gradient(95%_60%_at_50%_75%,#15803D_0%,#22C55E_100%)]",
  "shadow-[0px_4px_24px_-8px_#22C55E,inset_0px_1px_8px_-4px_#FFFFFF]",
  "after:absolute after:top-[1px] after:right-[10%] after:w-[60%] after:h-[1px]",
  "after:bg-gradient-to-r after:from-transparent after:via-white/50 after:to-transparent"
);

export interface CandyButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: "default" | "success" | "danger";
}

export function CandyButton({
  className,
  children = "Candy Button",
  variant = "default",
  ...props
}: CandyButtonProps) {
  return (
    <button
      className={cn(candyVariantClassName(variant), className)}
      {...props}
    >
      {children}
    </button>
  );
}

export interface CandyButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children?: React.ReactNode;
  variant?: "default" | "success" | "danger";
}

export function CandyButtonLink({
  className,
  href,
  children = "Candy Button",
  variant = "default",
  ...props
}: CandyButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(candyVariantClassName(variant), className)}
      {...props}
    >
      {children}
    </Link>
  );
}

export default CandyButton;
