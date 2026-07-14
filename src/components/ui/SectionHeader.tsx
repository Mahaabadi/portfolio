// src/components/ui/SectionHeader.tsx
// The heading block that opens a homepage section (e.g. "Selected Work").
// Optional small label on top, a title, and an optional one-line intro.

import { ReactNode } from "react";

type SectionHeaderProps = {
  label?: string; // small uppercase tag above the title, e.g. "Selected work"
  title: string;
  intro?: ReactNode; // optional short line under the title
};

export function SectionHeader({ label, title, intro }: SectionHeaderProps) {
  return (
    <div style={{ maxWidth: "42rem", marginBottom: "var(--space-12)" }}>
      {label && (
        <p
          style={{
            margin: 0,
            marginBottom: "var(--space-3)",
            fontSize: "var(--text-sm)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--color-ink-soft)",
          }}
        >
          {label}
        </p>
      )}

      <h2
        style={{
          margin: 0,
          fontSize: "var(--text-2xl)",
          fontWeight: 600,
          letterSpacing: "-0.02em",
          lineHeight: 1.15,
          color: "var(--color-ink)",
        }}
      >
        {title}
      </h2>

      {intro && (
        <p
          style={{
            margin: 0,
            marginTop: "var(--space-4)",
            fontSize: "var(--text-lg)",
            color: "var(--color-ink-muted)",
            lineHeight: 1.5,
          }}
        >
          {intro}
        </p>
      )}
    </div>
  );
}