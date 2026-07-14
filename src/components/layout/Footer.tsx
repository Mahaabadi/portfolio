// src/components/layout/Footer.tsx
// The bottom of every page: a small human sign-off plus the essential links.
// The "Email" link routes to /contact (never opens a mail app directly).

import Link from "next/link";
import { Container } from "@/components/layout/Container";

const links = [
  {
    label: "Email",
    href: "/contact",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/maha-abadi",
    external: true,
  },
  {
    label: "Résumé",
    href: "/resume.pdf",
    external: true,
  },
];

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--color-line)",
        marginTop: "var(--space-24)",
        paddingBlock: "var(--space-12)",
      }}
    >
      <Container>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-6)",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "var(--color-ink-muted)",
              fontSize: "var(--text-base)",
            }}
          >
            Designed &amp; built by Maha — let&apos;s make something thoughtful.
          </p>

          <ul
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-6)",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {links.map((link) =>
              link.external ? (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                    style={{
                      color: "var(--color-ink)",
                      textDecoration: "none",
                      fontSize: "var(--text-base)",
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ) : (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-link"
                    style={{
                      color: "var(--color-ink)",
                      textDecoration: "none",
                      fontSize: "var(--text-base)",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>
      </Container>
    </footer>
  );
}