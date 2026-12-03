import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmailButton } from "@/components/ui/EmailContact";
import { PortfolioIcon } from "@/components/ui/PortfolioIcon";

export const metadata: Metadata = {
  title: "Contact | Maha Abadi",
  description: "Connect with Maha Abadi, UX designer and researcher in Seattle, Washington.",
};

const email = "mahaabadi9@gmail.com";

export default function ContactPage() {
  return (
    <article className="polish-contact">
      <header className="polish-contact-heading">
        <span className="polish-eyebrow">CONTACT</span>
        <h1>Let&apos;s connect.</h1>
        <div className="polish-contact-note" aria-hidden="true">
          <span>Say hello!</span>
          <svg viewBox="0 0 90 40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6c17 18 37 6 53 16 8 5 14 10 29 9m-11-8 11 8-11 7" /></svg>
        </div>
      </header>
      <div className="polish-contact-list">
        <a className="polish-contact-card" href={`mailto:${email}`}>
          <span className="polish-contact-icon"><PortfolioIcon name="mail" /></span>
          <span className="polish-contact-copy"><strong>Email me</strong><span>{email}</span></span>
          <PortfolioIcon name="arrow" className="polish-card-arrow" />
        </a>
        <CopyEmailButton card />
        <a className="polish-contact-card" href="https://www.linkedin.com/in/maha-abadi/" target="_blank" rel="noopener noreferrer">
          <span className="polish-contact-icon"><PortfolioIcon name="linkedin" /></span>
          <span className="polish-contact-copy"><strong>LinkedIn</strong><span>Connect with me professionally</span></span>
          <PortfolioIcon name="arrow" className="polish-card-arrow" />
        </a>
        <a className="polish-contact-card" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          <span className="polish-contact-icon"><PortfolioIcon name="file" /></span>
          <span className="polish-contact-copy"><strong>Résumé</strong><span>View my experience and qualifications (PDF)</span></span>
          <PortfolioIcon name="arrow" className="polish-card-arrow" />
        </a>
        <a href="/resume.pdf" download="Maha-Abadi-Resume.pdf" className="polish-resume-download"><PortfolioIcon name="download" /> Download résumé (PDF)</a>
      </div>
      <footer className="polish-contact-footer"><Link href="/#work"><PortfolioIcon name="left" /> Back to selected work</Link><span>Seattle, WA</span></footer>
    </article>
  );
}
