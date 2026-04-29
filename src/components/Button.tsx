"use client";

import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-7 py-3 rounded-lg font-semibold text-sm tracking-wide transition-all duration-500 ease-out cursor-pointer";

  const variants = {
    primary:
      "bg-gradient-to-r from-primary to-primary-light text-white border border-primary-light/30 shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20 hover:from-primary-dark hover:to-primary hover:border-primary/40",
    secondary:
      "bg-gradient-to-r from-primary to-primary-light text-white border border-primary-light/30 shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20 hover:from-primary-dark hover:to-primary hover:border-primary/40",
    outline:
      "bg-transparent text-primary border border-slate-300 hover:border-primary hover:bg-primary/5 hover:shadow-md hover:shadow-primary/5",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
