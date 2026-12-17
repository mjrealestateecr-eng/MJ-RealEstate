import Link from "next/link";
import type { ReactNode } from "react";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export const textLinkClass =
  "inline-flex min-h-11 items-center underline decoration-gold decoration-1 underline-offset-8 transition-[text-underline-offset] duration-300 hover:underline-offset-4";

export default function TextLink({ href, children, className = "" }: TextLinkProps) {
  const classes = `${textLinkClass} ${className}`;

  if (/^(https?|tel|mailto):/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={classes} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
