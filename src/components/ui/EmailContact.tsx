"use client";

import { useEffect, useRef, useState } from "react";
import { PortfolioIcon } from "./PortfolioIcon";

export const PORTFOLIO_EMAIL = "mahaabadi9@gmail.com";

export function CopyEmailButton({ card = false }: { card?: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copyEmail() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
      ok = true;
    } catch {
      const selection = document.createElement("textarea");
      selection.value = PORTFOLIO_EMAIL;
      selection.readOnly = true;
      selection.style.position = "fixed";
      selection.style.opacity = "0";
      const active = document.activeElement as HTMLElement | null;
      document.body.appendChild(selection);
      try {
        selection.select();
        ok = document.execCommand("copy");
      } catch { ok = false; }
      finally { selection.remove(); active?.focus(); }
    }
    setStatus(ok ? "copied" : "error");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 4000);
  }
  const title = status === "copied" ? "Copied!" : status === "error" ? "Copy unavailable" : "Copy email address";
  return (
    <>
      <button type="button" onClick={copyEmail} className={card ? "polish-contact-card polish-copy-card" : "portfolio-button"}>
        {card ? (
          <><span className="polish-contact-icon"><PortfolioIcon name={status === "copied" ? "check" : "copy"} /></span>
          <span className="polish-contact-copy"><strong>{title}</strong><span>{status === "error" ? "Select the address in Email me." : "Save my address to your clipboard"}</span></span>
          <PortfolioIcon name={status === "copied" ? "check" : "arrow"} className="polish-card-arrow" /></>
        ) : <><PortfolioIcon name={status === "copied" ? "check" : "copy"} /><span>{title}</span></>}
      </button>
      <span className="portfolio-sr-only" role="status">{status === "copied" ? "Email address copied to clipboard." : status === "error" ? "Copy failed. You can select the visible email address manually." : ""}</span>
    </>
  );
}

export function EmailContact({ align = "left" }: { align?: "left" | "center" }) {
  return (
    <div className={`portfolio-email-actions${align === "center" ? " is-centered" : ""}`}>
      <a href={`mailto:${PORTFOLIO_EMAIL}`} className="portfolio-email-address"><PortfolioIcon name="mail" />{PORTFOLIO_EMAIL}</a>
      <CopyEmailButton />
    </div>
  );
}
