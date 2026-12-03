"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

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
    y: 12,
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
    <section id="top" className="journal-hero-section">
      <div className="journal-hero">

        {/* Journal background */}
        <div
          className="journal-background"
          aria-hidden="true"
        >
          <Image
            src="/journal-background.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="journal-background-image"
          />
        </div>

        {/* Left side — text placeholders */}
        <motion.div
          className="journal-copy"
          variants={reduce ? undefined : group}
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "show"}
        >
          <motion.div className="maha-identity" variants={reduce ? undefined : item}>
            <p className="maha-name">Maha Abadi</p>
            <p className="maha-role">UX Designer and Researcher</p>
            <p className="maha-location">
              <svg viewBox="0 0 66 32" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                {/* A tiny Seattle skyline, a hand-drawn trail and a map pin. */}
                <path d="M2 27h23M6 26V21h4v5M20 26v-9h4v9M13 26l1.5-17M18 26 16.5 9M12 9h7M10 7c3-2.7 7.5-2.7 11 0l-2.7 2h-5.7L10 7ZM15.5 5V1.5" />
                <path d="M27 27c5.5-9 10 4 15-3 1.5-2 2-5 4.5-5" strokeDasharray="2 3.5" />
                <path d="M48 11a7.5 7.5 0 0 1 15 0c0 4.7-7.5 12.5-7.5 12.5S48 15.7 48 11Z" />
                <circle cx="55.5" cy="11" r="2.8" />
              </svg>
              <span className="maha-location-label">Seattle, WA</span>
            </p>
          </motion.div>
          <motion.h1
            className="journal-heading"
            variants={reduce ? undefined : item}
          >
            <span className="journal-headline-line">I understand people,</span>
            <span className="journal-headline-line journal-headline-accent">challenge assumptions,</span>
            <span className="journal-headline-line">and design better experiences.</span>
          </motion.h1>

          <motion.p
            className="journal-description"
            variants={reduce ? undefined : item}
          >
            I&apos;m a UX designer and researcher with a background in Sociology and
            Anthropology, currently pursuing my Master&apos;s in Human-Centered
            Design &amp; Engineering at the University of Washington. I bring social
            science and product design together to create accessible, meaningful digital experiences.
          </motion.p>

          <motion.div
            className="journal-actions"
            variants={reduce ? undefined : item}
          >
            <a
              href="#work"
              className="journal-contact-button"
            >
              Explore my work →
            </a>

            <a
              href="/about"
              className="journal-work-link"
            >
              More about me →
            </a>
          </motion.div>
        </motion.div>

        {/* Right side — layered portrait */}
        <div className="journal-portrait-stage">
          <div className="journal-portrait-layers">

            {/* Taped paper */}
            <div className="journal-portrait-paper">
              <Image
                src="/portrait-paper.png"
                alt=""
                fill
                sizes="(max-width: 820px) 340px, 550px"
                className="journal-layer-image"
              />
            </div>

            {/* Original portrait */}
            <div className="journal-portrait-photo">
              <Image
                src="/maha-v2.png"
                alt="Portrait of Maha Abadi"
                fill
                priority
                sizes="(max-width: 820px) 600px, 900px"
                className="journal-layer-image"
              />
            </div>

          </div>
        </div>
      </div>

      <style>{`

        /* Full-width hero */

        .journal-hero-section {
          position: relative;
          width: 100%;
          margin-top: -82px;
          padding: 0 0 64px;
        }

        .journal-hero {
          position: relative;
          isolation: isolate;
          box-sizing: border-box;

          width: 100%;
          aspect-ratio: 1672 / 941;

          display: grid;
          grid-template-columns: 1fr 0.9fr;
          grid-template-rows: minmax(0, 1fr);
          align-items: center;
          gap: 5%;

          padding: 10% 10% 8% 15%;

          overflow: hidden;
          background-color: #85866A;
        }

        .journal-background {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
        }

        .journal-background-image {
          object-fit: fill;
        }

        /* Kalam — handwritten headline */

        .journal-copy {
          position: relative;
          z-index: 2;
          min-width: 0;
        }

        .journal-heading {
          margin: 0;

          font-family: var(--font-handwritten, cursive);
          font-size: clamp(2rem, 3.5vw, 3.5rem);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: 0;

          color: #51563B;
        }

        /* DM Sans — supporting text */

        .journal-description {
          margin: 24px 0 0;
          max-width: 440px;

          font-family: var(--font-sans, system-ui, sans-serif);
          font-size: clamp(1rem, 1.4vw, 1.2rem);
          font-weight: 400;
          line-height: 1.65;

          color: #51563B;
        }

        /* Buttons */

        .journal-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 20px;
          margin-top: 32px;
        }

        .journal-contact-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          padding: 12px 24px;
          border-radius: 10px;

          background-color: #791D29;
          color: #FBF8F0;

          font-family: var(--font-sans, system-ui, sans-serif);
          font-size: 1rem;
          font-weight: 500;
          text-decoration: none;

          transition:
            transform 250ms ease,
            background-color 250ms ease;
        }

        .journal-contact-button:hover {
          background-color: #4D101C;
          transform: translateY(-3px);
        }

        .journal-work-link {
          display: inline-block;
          padding-block: 10px;

          color: #51563B;

          font-family: var(--font-sans, system-ui, sans-serif);
          font-size: 1rem;
          font-weight: 500;
          text-decoration: none;

          transition:
            color 250ms ease,
            transform 250ms ease;
        }

        .journal-work-link:hover {
          color: #791D29;
          transform: translateX(4px);
        }

        /* Portrait composition */

        .journal-portrait-stage {
          position: relative;
          align-self: stretch;
          min-height: 0;
          width: 100%;
        }

        .journal-portrait-layers {
          position: absolute;
          inset: 0;

          transform: rotate(3deg);

          transition:
            transform 400ms cubic-bezier(
              0.22, 1, 0.36, 1
            );
        }

        @media (hover: hover) and (pointer: fine) {
          .journal-portrait-layers:hover {
            transform: rotate(1deg) scale(1.045);
          }
        }

        .journal-portrait-paper {
          position: absolute;
          inset: 0 0 4% 0;
          z-index: 1;

          filter: drop-shadow(
            2px 5px 6px rgba(41, 39, 32, 0.10)
          );
        }

        .journal-portrait-photo {
          position: absolute;
          inset: 8% 5% 10% 5%;
          z-index: 2;

          transform: translateX(-4%) scale(1.6);
          transform-origin: center bottom;

          filter: drop-shadow(
            2px 3px 3px rgba(41, 39, 32, 0.08)
          );
        }

        .journal-layer-image {
          display: block;
          object-fit: contain;
          object-position: center bottom;
        }

        /* Mobile */

        @media (max-width: 1100px) {
          .journal-hero-section {
            margin-top: 0;
            padding: 24px 0 48px;
          }

          .journal-hero {
            aspect-ratio: auto;
            grid-template-columns: 1fr;
            grid-template-rows: auto auto;
            gap: 32px;

            padding: 36px 24px 24px;

            background-color: #F5F0E4;
            border: 10px solid #85866A;
          }

          .journal-background {
            display: none;
          }

          .journal-copy {
            max-width: 520px;
            width: 100%;
            margin: 0 auto;
          }

          .journal-heading {
            font-size: clamp(2rem, 7vw, 2.75rem);
          }

          .journal-description {
            margin-top: 18px;
          }

          .journal-actions {
            margin-top: 24px;
            gap: 12px 20px;
          }

          .journal-portrait-stage {
            width: 100%;
            max-width: 380px;
            aspect-ratio: 0.9;
            margin: 0 auto;
          }

          .journal-portrait-photo {
            transform: translateX(-4%) scale(1.55);
          }
        }


        /* Approved homepage introduction */
        .journal-greeting {
          margin: 0 0 9px;
          color: #51563B;
          font-size: clamp(0.95rem, 1.2vw, 1.15rem);
          font-weight: 500;
          line-height: 1.4;
        }

        .journal-headline-line {
          display: block;
        }

        .journal-headline-accent {
          color: #791D29;
        }

        @media (min-width: 1025px) {
          .journal-heading {
            font-size: clamp(1.7rem, 2.75vw, 3.25rem);
            line-height: 1.18;
          }

          .journal-description {
            margin-top: 18px;
            line-height: 1.55;
          }

          .journal-actions {
            margin-top: 22px;
            gap: 16px;
          }
        }

        @media (min-width: 1025px) and (max-width: 1200px) {
          .journal-description {
            font-size: 0.94rem;
          }

          .journal-contact-button {
            padding-inline: 16px;
          }

          .journal-contact-button,
          .journal-work-link {
            font-size: 0.94rem;
          }
        }

        /* Reduced motion accessibility */

        @media (prefers-reduced-motion: reduce) {
          .journal-portrait-layers,
          .journal-contact-button,
          .journal-work-link {
            transition: none;
          }

          .journal-portrait-layers:hover {
            transform: rotate(3deg);
          }

          .journal-contact-button:hover,
          .journal-work-link:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}