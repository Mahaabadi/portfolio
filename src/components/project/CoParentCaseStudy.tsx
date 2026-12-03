"use client";

import { useEffect, useRef } from "react";
import { coParentMarkup } from "./coParentMarkup";
import { mountCoParentDemo } from "./coParentDemo.js";
import "./CoParentCaseStudy.css";

export function CoParentCaseStudy() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (root.current) return mountCoParentDemo(root.current);
  }, []);
  return <div ref={root} className="coparent-study" dangerouslySetInnerHTML={{ __html: coParentMarkup }} />;
}
