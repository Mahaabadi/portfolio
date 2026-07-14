// src/components/sections/Hero.tsx
// The first thing visitors see: an impact-led headline, one supporting line,
// and a clear next step — now with an editorial, softly-masked portrait on the right.
"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/LinkButton";

const group: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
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

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      style={{
        paddingBlockStart: "var(--space-24)",
        paddingBlockEnd: "var(--space-16)",
      }}
    >
      <Container>
        <div className="hero-grid">
          <motion.div
            variants={reduce ? undefined : group}
            initial={reduce ? false : "hidden"}
            animate={reduce ? undefined : "show"}
            style={{ maxWidth: "40rem" }}
          >
            <motion.h1
              variants={reduce ? undefined : item}
              style={{
                margin: 0,
                fontSize: "clamp(2.25rem, 6vw, 3.5rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                fontWeight: 600,
                color: "var(--color-ink)",
              }}
            >
              I design products that help people feel more capable, connected,
              and supported.
            </motion.h1>

            <motion.p
              variants={reduce ? undefined : item}
              style={{
                margin: 0,
                marginTop: "var(--space-6)",
                fontSize: "clamp(1.05rem, 2.5vw, 1.25rem)",
                lineHeight: 1.5,
                color: "var(--color-ink-muted)",
                maxWidth: "38rem",
              }}
            >
              A product designer turning complex, human problems into software
              that feels calm, clear, and worth returning to.
            </motion.p>

            <motion.div
              variants={reduce ? undefined : item}
              style={{
                marginTop: "var(--space-8)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "var(--space-4)",
              }}
            >
              <LinkButton href="/contact">Let&apos;s talk</LinkButton>

              <a
                href="#work"
                className="text-link"
                style={{
                  fontSize: "var(--text-base)",
                  color: "var(--color-ink)",
                  fontWeight: 500,
                }}
              >
                See selected work →
              </a>
            </motion.div>
          </motion.div>

          <div className="hero-portrait-wrap">
            <Image
              src="/maha-portrait.png"
              alt="Portrait of Maha Abadi, product designer"
              width={896}
              height={1195}
              priority
              sizes="(max-width: 820px) 360px, 550px"
              className="hero-portrait"
            />
          </div>
        </div>
      </Container>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.12fr 0.88fr;
          gap: var(--space-12);
          align-items: center;
        }

        .hero-portrait-wrap {
          position: relative;
          width: 100%;
          max-width: 550px;
          justify-self: center;
          transform: translateY(12px);
          isolation: isolate;
        }

        .hero-portrait-wrap::before {
          content: "";
          position: absolute;
          z-index: -2;
          width: 88%;
          height: 86%;
          left: 6%;
          top: 8%;

          background: radial-gradient(
            ellipse at 48% 45%,
            rgba(244, 232, 214, 0.95) 0%,
            rgba(244, 232, 214, 0.78) 55%,
            rgba(244, 232, 214, 0.28) 78%,
            transparent 100%
          );

          border-radius:
            46% 54% 43% 57% /
            52% 42% 58% 48%;

          filter: blur(28px);
          transform: rotate(-3deg) scale(1.03);
          pointer-events: none;
        }

        .hero-portrait-wrap::after {
          content: "";
          position: absolute;
          z-index: -1;
          width: 78%;
          height: 72%;
          left: 12%;
          top: 14%;

          background: rgba(238, 223, 201, 0.34);

          border-radius:
            57% 43% 52% 48% /
            44% 58% 42% 56%;

          filter: blur(54px);
          transform: rotate(5deg);
          pointer-events: none;
        }

        .hero-portrait {
          position: relative;
          z-index: 1;
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;

          -webkit-mask-image: radial-gradient(
            ellipse 80% 82% at 50% 49%,
            #000 0%,
            #000 68%,
            rgba(0, 0, 0, 0.92) 76%,
            rgba(0, 0, 0, 0.52) 87%,
            transparent 100%
          );

          mask-image: radial-gradient(
            ellipse 80% 82% at 50% 49%,
            #000 0%,
            #000 68%,
            rgba(0, 0, 0, 0.92) 76%,
            rgba(0, 0, 0, 0.52) 87%,
            transparent 100%
          );

          -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;

          -webkit-mask-size: 100% 100%;
          mask-size: 100% 100%;

          border-radius:
            48% 52% 45% 55% /
            54% 43% 57% 46%;

          filter:
            contrast(0.98)
            brightness(1.01)
            saturate(0.99);
        }

        @media (max-width: 820px) {
          .hero-grid {
            grid-template-columns: 1fr;
          }

          .hero-portrait-wrap {
            max-width: 360px;
            margin-top: var(--space-8);
            justify-self: center;
            transform: none;
          }

          .hero-portrait-wrap::before {
            filter: blur(22px);
          }

          .hero-portrait-wrap::after {
            filter: blur(40px);
          }
        }
      `}</style>
    </section>
  );
}