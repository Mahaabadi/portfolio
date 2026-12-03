"use client";

import { useEffect, useRef } from "react";
import { aboutJournalMarkup } from "./aboutJournalMarkup";
import { mountAboutJournal } from "./aboutJournal.js";
import "./AboutJournal.css";

export function AboutJournal() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (root.current) return mountAboutJournal(root.current);
  }, []);
  return (
    <div
      className="about-journal"
      ref={root}
      dangerouslySetInnerHTML={{ __html: aboutJournalMarkup }}
    />
  );
}
