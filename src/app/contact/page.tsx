// src/app/contact/page.tsx
// Contact: a warm invitation and the few ways to reach me.
// Primary email interaction is handled by the reusable EmailContact component.

import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { EmailContact } from "@/components/ui/EmailContact";

export const metadata: Metadata = {
  title: "Contact — Maha",
  description:
    "Get in touch — about a role, a project, or an idea worth talking through.",
};

const secondaryLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/maha-abadi",
  },
  {
    label: "Résumé",
    href: "/resume.pdf",
  },
];

export default function ContactPage() {
  return (
    <article
      style={{
        paddingBlockStart: "var(--space-16)",
        paddingBlockEnd: "var(--space-24)",
      }}
    >
      <Container>
        <div style={{ maxWidth: "40rem" }}>
          {/* Eyebrow */}
          <p
            style={{
              margin: 0,
              fontSize: "var(--text-sm)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-ink-soft)",
            }}
          >
            Contact
          </p>

          {/* Heading */}
          <h1
            style={{
              margin: 0,
              marginTop: "var(--space-6)",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              fontWeight: 600,
              color: "var(--color-ink)",
            }}
          >
            Let&apos;s talk.
          </h1>

          {/* Intro */}
          <p
            style={{
              margin: 0,
              marginTop: "var(--space-6)",
              fontSize: "var(--text-xl)",
              lineHeight: 1.5,
              color: "var(--color-ink-muted)",
            }}
          >
            Whether it&apos;s a role, a project, or an idea you&apos;re still
            chewing on, I&apos;d love to hear from you. Some of the best
            conversations start before there&apos;s a perfect reason for them.
          </p>

          {/* Email component */}
          <div style={{ marginTop: "var(--space-8)" }}>
            <EmailContact align="left" />
          </div>

          {/* Secondary links */}
          <div
            style={{
              marginTop: "var(--space-8)",
              display: "flex",
              flexWrap: "wrap",
              gap: "var(--space-6)",
            }}
          >
            {secondaryLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
                style={{
                  fontSize: "var(--text-base)",
                  color: "var(--color-ink-muted)",
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Availability */}
          <p
            style={{
              margin: 0,
              marginTop: "var(--space-16)",
              fontSize: "var(--text-base)",
              color: "var(--color-ink-soft)",
            }}
          >
            Open to new product design roles, freelance collaborations, and
            conversations about building products that make people feel more
            capable, connected, and supported.
          </p>
        </div>
      </Container>
    </article>
  );
}