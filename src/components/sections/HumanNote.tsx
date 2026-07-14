// src/components/sections/HumanNote.tsx
// A short, warm, human moment near the end — voice over credentials.
// Serves the "someone I'd want on my team" feeling, then links to About.
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function HumanNote() {
  const reduce = useReducedMotion();

  return (
    <section style={{ paddingBlock: "var(--space-16)" }}>
      <Container>
        <motion.div
          variants={reduce ? undefined : item}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-80px" }}
          style={{ maxWidth: "38rem" }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "var(--text-xl)",
              lineHeight: 1.5,
              color: "var(--color-ink)",
              fontWeight: 500,
              letterSpacing: "-0.01em",
            }}
          >
            I&apos;m at my best when a problem is messy and deeply human — the
            kind that only makes sense once you understand the people living it.
          </p>

          <p
            style={{
              margin: 0,
              marginTop: "var(--space-4)",
              fontSize: "var(--text-lg)",
              lineHeight: 1.6,
              color: "var(--color-ink-muted)",
            }}
          >
            I care about the people on the other side of the screen, and the
            people building beside me. Good work, to me, is a team feeling proud
            of something that genuinely helped someone.
          </p>

          <Link
            href="/about"
            className="text-link"
            style={{
              display: "inline-block",
              marginTop: "var(--space-6)",
              fontSize: "var(--text-base)",
              fontWeight: 500,
              color: "var(--color-ink)",
            }}
          >
            More about how I got here →
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}