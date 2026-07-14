// src/components/layout/Nav.tsx

import Link from "next/link";
import { Container } from "@/components/layout/Container";

const links = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "color-mix(in srgb, var(--color-bg) 88%, transparent)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--color-line)",
      }}
    >
      <Container>
        <nav
          aria-label="Primary"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "4rem",
            gap: "var(--space-4)",
          }}
        >
          <Link
            href="/"
            style={{
              flexShrink: 0,
              fontWeight: 600,
              fontSize: "var(--text-lg)",
              color: "var(--color-ink)",
              textDecoration: "none",
              letterSpacing: "-0.01em",
            }}
          >
            Maha
          </Link>

          <ul
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  style={{
                    fontSize: "var(--text-base)",
                    color: "var(--color-ink-muted)",
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            <li>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: "var(--text-base)",
                  color: "var(--color-ink)",
                  textDecoration: "none",
                  border: "1px solid var(--color-line)",
                  borderRadius: "var(--radius)",
                  padding: "var(--space-2) var(--space-4)",
                }}
              >
                Résumé
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}