// src/app/about/page.tsx
// The About page. Editorial and warm: approach first, the "why" second,
// a teammate note to close. Copy is presented verbatim — only structured.

import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/LinkButton";

export const metadata: Metadata = {
  title: "About — Maha",
  description:
    "How I approach product design, why I think this way, and what it's like to work with me.",
};

// Shared styles so the three sections stay consistent and easy to scan.
const headingStyle = {
  margin: 0,
  marginBottom: "var(--space-6)",
  fontSize: "var(--text-xl)",
  fontWeight: 600,
  letterSpacing: "-0.02em",
  color: "var(--color-ink)",
} as const;

const bodyStyle = {
  margin: 0,
  fontSize: "var(--text-lg)",
  lineHeight: 1.7,
  color: "var(--color-ink-muted)",
} as const;

export default function AboutPage() {
  return (
    <article style={{ paddingBlockStart: "var(--space-16)", paddingBlockEnd: "var(--space-24)" }}>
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
            About
          </p>

          {/* How I approach work */}
          <section style={{ paddingBlockStart: "var(--space-8)" }}>
            <h1 style={headingStyle}>How I approach work</h1>
            <div style={{ display: "grid", gap: "var(--space-6)" }}>
              <p style={bodyStyle}>
                Give me a problem and my first move usually isn’t to solve it — it’s
                to figure out what’s actually going on underneath. A lot of what looks
                like a design problem starts somewhere messier: a habit, a constraint,
                a thing people stopped expecting to work. So before I touch a screen, I
                want to know what someone is really trying to do, and where their day
                got harder than it needed to be.
              </p>
              <p style={bodyStyle}>
                I’m not interested in making a weak idea prettier. I’d rather find the
                real problem and solve that one. Understanding people isn’t the soft
                part of the work — it’s the part everything else stands on.
              </p>
            </div>
          </section>

          {/* Why I think this way */}
          <section style={{ paddingBlockStart: "var(--space-16)" }}>
            <h2 style={headingStyle}>Why I think this way</h2>
            <div style={{ display: "grid", gap: "var(--space-6)" }}>
              <p style={bodyStyle}>
                I came to design through sociology and community-based work, often as
                the person in the room translating between different languages,
                expectations, and ways of making sense of the world. You learn quickly
                to question first impressions — your own included — and to notice that
                what people say they want and what they actually need are rarely the
                same sentence. Finding that gap is the real job, not a step to rush
                past.
              </p>
              <p style={bodyStyle}>
                Design gave me somewhere to put all of that. And lately I’ve started
                building what I design instead of just handing it off, so the version
                that ships is the version I meant.
              </p>
            </div>
          </section>

          {/* A note for whoever I work with next */}
          <section style={{ paddingBlockStart: "var(--space-16)" }}>
            <h2 style={headingStyle}>A note for whoever I work with next</h2>
            <div style={{ display: "grid", gap: "var(--space-6)" }}>
              <p style={bodyStyle}>
                The work I’m proudest of always came from a small group of people who
                argued well, laughed easily, and were a little stubborn about getting
                it right. I’ll push on an idea — including my own — and I’d rather be
                usefully wrong than politely agreeable. I ask a lot of questions, and I
                like working with people who do the same.
              </p>
              <p style={bodyStyle}>
                If you’re building something that matters, I’d love to talk.
              </p>
            </div>
          </section>

          {/* Call to action */}
          <div style={{ marginTop: "var(--space-12)" }}>
            <LinkButton href="/contact">Let’s talk</LinkButton>
          </div>
        </div>
      </Container>
    </article>
  );
}