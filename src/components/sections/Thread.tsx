// src/components/sections/Thread.tsx
// The quiet, editorial section that names what connects the work:
// reducing complexity and friction so people feel more capable, connected, supported.
// Comes AFTER the work — impact first, the "why" second.
"use client";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Container } from "@/components/layout/Container";

const feelings = [
  {
    word: "capable",
    line: "clear enough to act without second-guessing.",
  },
  {
    word: "connected",
    line: "closer to the people and things that matter.",
  },
  {
    word: "supported",
    line: "like something is quietly on their side.",
  },
];

const group: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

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

export function Thread() {
  const reduce = useReducedMotion();

  return (
    <section style={{ paddingBlock: "var(--space-24)" }}>
      <Container>
        <motion.div
          variants={reduce ? undefined : group}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-80px" }}
          style={{ maxWidth: "40rem" }}
        >
          <motion.p
            variants={reduce ? undefined : item}
            style={{
              margin: 0,
              marginBottom: "var(--space-4)",
              fontSize: "var(--text-sm)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-ink-soft)",
            }}
          >
            The through-line
          </motion.p>

          <motion.h2
            variants={reduce ? undefined : item}
            style={{
              margin: 0,
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              fontWeight: 600,
              color: "var(--color-ink)",
            }}
          >
            However different the products look, the work is the same: taking
            weight off people&apos;s shoulders.
          </motion.h2>

          <motion.p
            variants={reduce ? undefined : item}
            style={{
              margin: 0,
              marginTop: "var(--space-6)",
              fontSize: "var(--text-lg)",
              lineHeight: 1.6,
              color: "var(--color-ink-muted)",
            }}
          >
            A planner, a healthcare form, an album page — underneath, each one
            finds where life feels more complicated or effortful than it
            should, and designs that friction away.
          </motion.p>

          <motion.div
            variants={reduce ? undefined : item}
            style={{ marginTop: "var(--space-12)" }}
          >
            <p
              style={{
                margin: 0,
                marginBottom: "var(--space-6)",
                fontSize: "var(--text-base)",
                color: "var(--color-ink-soft)",
              }}
            >
              So the people using them feel more —
            </p>

            <ul className="thread-feelings">
              {feelings.map((feeling) => (
                <li key={feeling.word} className="thread-feeling">
                  <span className="thread-word">{feeling.word}</span>
                  <span className="thread-line">{feeling.line}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </Container>

      <style>{`
        .thread-feelings {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: var(--space-6);
        }

        .thread-feeling {
          display: flex;
          gap: var(--space-4);
          align-items: baseline;
        }

        .thread-word {
          font-size: var(--text-xl);
          font-weight: 600;
          color: var(--color-ink);
          letter-spacing: -0.01em;
          min-width: 6.5rem;
        }

        .thread-line {
          font-size: var(--text-lg);
          color: var(--color-ink-muted);
          line-height: 1.5;
        }

        @media (max-width: 520px) {
          .thread-feelings {
            gap: var(--space-8);
          }

          .thread-feeling {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--space-1);
          }

          .thread-word {
            min-width: 0;
          }
        }
      `}</style>
    </section>
  );
}