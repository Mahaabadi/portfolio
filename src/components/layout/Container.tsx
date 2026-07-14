// src/components/layout/Container.tsx
// A simple wrapper that centers content and caps its width, so every
// section on the site lines up to the same edges.

import { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string; // optional extra styles from the parent
};

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={className}
      style={{
        maxWidth: "var(--container-max)",
        marginInline: "auto", // centers the block horizontally
        paddingInline: "var(--space-6)", // breathing room on the sides
        width: "100%",
      }}
    >
      {children}
    </div>
  );
}