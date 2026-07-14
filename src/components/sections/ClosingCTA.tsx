// src/components/sections/ClosingCTA.tsx
// The conversion moment: a warm invitation, the reusable email interface
// (copy-first, no mail app auto-open), plus LinkedIn / Résumé links.
"use client";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Container } from "@/components/layout/Container";
import { EmailContact } from "@/components/ui/EmailContact";

const links = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/maha-abadi",
  },
  {
    label: "Résumé",
    href: "/resume.pdf",
  },
];

const item: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export function ClosingCTA() {
  const reduce = useReducedMotion();

  return (
    <section style={{ paddingBlock: "var(--space-24)" }}>
      <Container>
        <motion.div
          variants={reduce ? undefined : item}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-80px" }}
          style={{
            maxWidth: "40rem",
            marginInline: "auto",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              fontWeight: 600,
              color: "var(--color-ink)",
            }}
          >
            Have a problem worth solving?
          </h2>

          <p
            style={{
              margin: 0,
              marginTop: "var(--space-4)",
              fontSize: "var(--text-lg)",
              lineHeight: 1.6,
              color: "var(--color-ink-muted)",
            }}
          >
            I&apos;d love to hear what you&apos;re working on — whether
            it&apos;s a role, a project, or just an idea you&apos;re thinking
            through.
          </p>

          <div
            style={{
              marginTop: "var(--space-8)",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <EmailContact align="center" />
          </div>

          <div
            style={{
              marginTop: "var(--space-6)",
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "var(--space-6)",
            }}
          >
            {links.map((link) => (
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
        </motion.div>
      </Container>
    </section>
  );
}