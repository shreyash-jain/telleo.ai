"use client";

import { useState, type ReactNode } from "react";

/**
 * Pill tabs over server-rendered panels. Every panel stays in the HTML (hidden when inactive),
 * so its content is still crawlable; only the visible one changes.
 */
export function Tabs({
  tabs, label, center, className = "",
}: { tabs: { key: string; label: string; content: ReactNode }[]; label: string; center?: boolean; className?: string }) {
  const [active, setActive] = useState(tabs[0]?.key);
  return (
    <div className={className}>
      <div className={center ? "flex justify-center" : ""}>
        <div role="tablist" aria-label={label} className="no-scrollbar inline-flex max-w-full overflow-x-auto rounded-full border border-line bg-paper p-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              id={`tab-${t.key}`}
              aria-controls={`panel-${t.key}`}
              aria-selected={active === t.key}
              onClick={() => setActive(t.key)}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                active === t.key ? "bg-ink text-white" : "text-slate-600 hover:text-ink"
              }`}
              data-track="home_tab"
              data-track-label={t.key}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {tabs.map((t) => (
        <div key={t.key} role="tabpanel" id={`panel-${t.key}`} aria-labelledby={`tab-${t.key}`} hidden={active !== t.key} className="mt-8">
          {t.content}
        </div>
      ))}
    </div>
  );
}
