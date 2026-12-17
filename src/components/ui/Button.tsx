import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  gold: "shine bg-gold text-deep hover:bg-champagne",
  navy: "bg-navy text-ivory hover:bg-royal",
  outline: "border border-current hover:border-gold",
};

export const buttonClass = (variant: keyof typeof variants = "gold") =>
  `inline-flex min-h-13 items-center justify-center px-7 py-3 text-center text-base font-medium transition-colors duration-300 active:opacity-80 ${variants[variant]}`;

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}

export default function Button({ href, children, variant, className = "" }: ButtonProps) {
  return (
    <Link href={href} className={`${buttonClass(variant)} ${className}`}>
      {children}
    </Link>
  );
}
