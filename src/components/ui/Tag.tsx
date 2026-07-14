// src/components/ui/Tag.tsx
// A small, quiet label — used on project cards for context like
// the year, platform, or role. Purely visual, no interaction.

import { ReactNode } from "react";

type TagProps = {
  children: ReactNode;
};

export function Tag({ children }: TagProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        fontSize: "var(--text-sm)",
        color: "var(--color-ink-muted)",
        background: "var(--color-surface)",
        border: "1px solid var(--color-line)",
        borderRadius: "999px",
        padding: "var(--space-1) var(--space-3)",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}