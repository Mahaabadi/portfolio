// src/components/ui/LinkButton.tsx
// A link that looks like a button. Used for the hero's call-to-action
// and any "let's talk" style actions. Two looks: primary (filled) and secondary (outline).

import Link from "next/link";
import { ReactNode } from "react";

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean; // set true for mailto / files / off-site links
};

export function LinkButton({
  href,
  children,
  variant = "primary",
  external = false,
}: LinkButtonProps) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--space-2)",
    padding: "var(--space-3) var(--space-6)",
    borderRadius: "var(--radius)",
    fontSize: "var(--text-base)",
    fontWeight: 500,
    textDecoration: "none",
    transition: "opacity var(--duration) var(--ease), background var(--duration) var(--ease)",
  } as const;

  const looks =
    variant === "primary"
      ? {
          background: "var(--color-accent)",
          color: "#ffffff",
          border: "1px solid var(--color-accent)",
        }
      : {
          background: "transparent",
          color: "var(--color-ink)",
          border: "1px solid var(--color-line)",
        };

  const style = { ...base, ...looks };

  // Off-site or file links use a plain <a>; internal routes use Next's <Link>.
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={style}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} style={style}>
      {children}
    </Link>
  );
}
