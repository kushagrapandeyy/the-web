"use client";

import { useState } from "react";
import { ArrowUpRight, FileSpreadsheet } from "lucide-react";

// Selected rows from `passport demo --json` at PassPort@8681737. The browser
// replays archived examples. It neither contacts EDGAR nor runs the verifier.
const examples = [
  {
    company: "Berkshire Hathaway", label: "Berkshire", year: 2016, cik: "1067983",
    filings: [
      { form: "2016 10-K", id: "0001193125-17-056969", cell: "6 / 3", amount: 223604,
        note: "The original annual report gives us the starting figure for 2016." },
      { form: "2017 10-K", id: "0001193125-18-057033", cell: "6 / 4", amount: 223604,
        note: "The next annual report repeats the amount. Its filing ID and the column containing 2016 have both changed." },
      { form: "2018 10-K", id: "0001193125-19-048926", cell: "5 / 5", amount: 215114,
        note: "Berkshire now lists investment and derivative gains separately. The same fiscal year shows $8.49 billion less revenue." },
    ],
  },
  {
    company: "Hertz Global Holdings", label: "Hertz", year: 2013, cik: "1364479",
    filings: [
      { form: "2013 10-K", id: "0001364479-14-000006", cell: "7 / 2", amount: 10771.9,
        note: "The original annual report shows 2013 revenue to the nearest tenth of a million dollars." },
      { form: "2013 10-K/A", id: "0001364479-14-000008", cell: "7 / 2", amount: 10771.9,
        note: "The amendment changes an auditor’s consent exhibit. Revenue stays the same, even in the same cell." },
      { form: "2014 10-K", id: "0001364479-15-000013", cell: "7 / 15", amount: 10775,
        note: "Hertz restated 2013 revenue in its next annual report. The new figure is $3.1 million higher, shown in whole millions." },
    ],
  },
];

export function FilingReplay() {
  const [company, setCompany] = useState(0);
  const [selected, setSelected] = useState(2);
  const example = examples[company];
  const filing = example.filings[selected];
  const source = `https://www.sec.gov/Archives/edgar/data/${example.cik}/${filing.id.replace(/-/g, "")}/R4.htm`;

  return (
    <section aria-label="Compare annual filings" className="rounded-2xl border border-line bg-surface p-4 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-paper">
          <FileSpreadsheet aria-hidden="true" size={18} className="text-accent-300" /> Filing replay
        </div>
        <div role="group" aria-label="Company" className="flex rounded-lg border border-line bg-canvas p-1">
          {examples.map((item, index) => (
            <button key={item.cik} type="button" aria-pressed={company === index}
              onClick={() => { setCompany(index); setSelected(2); }}
              className="min-h-10 rounded-md px-4 text-sm text-secondary transition-colors hover:text-paper aria-pressed:bg-raised aria-pressed:text-paper">
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 text-sm text-secondary">{example.company} / FY{example.year} revenue</div>
      <div className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-3" role="group" aria-label="Choose a filing">
        {example.filings.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={selected === index} aria-controls="filing-detail"
            onClick={() => setSelected(index)}
            className="min-h-16 rounded-lg border border-line px-1 py-3 text-sm text-secondary transition-colors hover:border-paper/40 aria-pressed:border-accent-300 aria-pressed:bg-accent-300/10 aria-pressed:text-paper sm:px-3 sm:text-left">
            <span className="block text-[0.67rem] sm:text-sm">{item.form}</span>
            <span className="mt-1 block text-[clamp(0.75rem,3.1vw,1.3rem)] font-semibold tabular-nums">${item.amount.toLocaleString("en-US")}</span>
          </button>
        ))}
      </div>
      <div className="mt-2 text-xs text-muted">USD millions. Select a filing to see its source.</div>
      <div id="filing-detail" aria-live="polite" aria-atomic="true" className="mt-5 border-t border-line pt-5">
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs text-secondary">
          <div>Filing ID <span className="ml-1 font-mono text-paper">{filing.id}</span></div>
          <div>Row / column <span className="ml-1 font-mono text-paper">{filing.cell}</span></div>
        </div>
        <div className="mt-3 text-base leading-relaxed text-paper sm:min-h-14">{filing.note}</div>
        <a className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm" href={source} target="_blank" rel="noopener noreferrer">
          View {filing.form} on SEC.gov <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
