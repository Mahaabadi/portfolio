// src/components/ui/EmailContact.tsx
// Reusable email CTA with one clear action: copy the email address.
"use client";

import { useState } from "react";

const EMAIL = "mahaabadi9@gmail.com";

type EmailContactProps = {
  align?: "left" | "center";
};

export function EmailContact({ align = "left" }: EmailContactProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("copied");
      setTimeout(() => setStatus("idle"), 2200);
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = EMAIL;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";

        document.body.appendChild(textarea);
        textarea.select();

        const copied = document.execCommand("copy");
        document.body.removeChild(textarea);

        if (!copied) {
          throw new Error("Copy command failed");
        }

        setStatus("copied");
        setTimeout(() => setStatus("idle"), 2200);
      } catch {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3500);
      }
    }
  }

  const isCenter = align === "center";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: isCenter ? "center" : "flex-start",
        gap: "var(--space-4)",
        textAlign: isCenter ? "center" : "left",
      }}
    >


      <button
        type="button"
        onClick={copyEmail}
        aria-label={
          status === "copied"
            ? "Email copied to clipboard!"
            : status === "error"
            ? "Copy failed. Select the email address manually."
            : "Copy email address to clipboard"
        }
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          minWidth: "10.5rem",
          padding: "var(--space-3) var(--space-6)",
          borderRadius: "var(--radius)",
          background: "var(--color-accent)",
          color: "#ffffff",
          border: "1px solid var(--color-accent)",
          fontSize: "var(--text-base)",
          fontWeight: 500,
          cursor: "pointer",
          transition:
            "opacity var(--duration) var(--ease), transform var(--duration) var(--ease)",
        }}
      >
        {status === "copied"
          ? "Copied to clipboard!"
          : status === "error"
          ? "Copy manually"
          : "Copy email address"}
      </button>

      <span
        aria-live="polite"
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          padding: 0,
          margin: "-1px",
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        {status === "copied"
          ? "Email address copied to clipboard."
          : status === "error"
          ? "Copy failed. Please select and copy the email address manually."
          : ""}
      </span>
    </div>
  );
}