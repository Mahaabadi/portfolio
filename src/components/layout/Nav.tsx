
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Maha", href: "/#top", external: false },
  { label: "Work", href: "/#work", external: false },
  { label: "About", href: "/about", external: false },
  { label: "Contact", href: "/contact", external: false },
  { label: "Résumé", href: "/resume.pdf", external: true },
] as const;

export function Nav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [workReached, setWorkReached] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;

    const nav = navRef.current;
    const work = document.getElementById("work");

    if (!nav || !work) return;

    const syncSection = () => {
      setWorkReached(
        work.getBoundingClientRect().top <=
          nav.getBoundingClientRect().bottom + 88,
      );
    };

    syncSection();

    window.addEventListener("scroll", syncSection, {
      passive: true,
    });

    window.addEventListener("resize", syncSection);

    return () => {
      window.removeEventListener("scroll", syncSection);
      window.removeEventListener("resize", syncSection);
    };
  }, [pathname]);

  // The page behind the floating navigation softly fades as visitors scroll.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    function syncScroll() {
      if (nav) {
        const value = window.scrollY > 16 ? "true" : "false";
        if (nav.dataset.scrolled !== value) nav.dataset.scrolled = value;
      }
    }
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, [pathname]);

  const homeSection = workReached ? "/#work" : "/#top";
  const currentHref = pathname === "/" ? homeSection : pathname;
  const currentType = pathname === "/" ? "location" : "page";

  return (
    <header className="site-nav" ref={navRef}>
      <nav aria-label="Primary" className="site-nav-bar">
        <ul className="site-nav-list">
          {links.map((link) => (
            <li key={link.href}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-nav-link"
                  data-label={link.label}
                >
                  <span>{link.label}</span>
                </a>
              ) : (
                <Link
                  href={link.href}
                  className="site-nav-link"
                  data-label={link.label}
                  aria-current={
                    currentHref === link.href
                      ? currentType
                      : undefined
                  }
                >
                  <span>{link.label}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
