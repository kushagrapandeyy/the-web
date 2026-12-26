"use client";

import { Download, Printer } from "lucide-react";

export function PrintButton() {
  return (
    <div className="flex flex-wrap items-center gap-5 print:hidden">
      <a href="/resume.pdf" download="Kushagra-Pandey-Resume.pdf" className="button-primary">
        <Download size={16} aria-hidden="true" /> Download PDF
      </a>
      <button type="button" onClick={() => window.print()} className="text-link">
        <Printer size={16} aria-hidden="true" /> Print
      </button>
    </div>
  );
}
