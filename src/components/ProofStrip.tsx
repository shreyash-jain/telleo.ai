import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { CASE_CALLS, CASE_PATH, CASE_PERIOD, CASE_WHO } from "@/content/proof";

/** One-line customer proof that links to the university case study. */
export function ProofStrip({ dark = false }: { dark?: boolean }) {
  return (
    <section className={dark ? "border-y border-white/10 bg-ink-2 text-white" : "border-b border-line bg-brand-50"}>
      <Link
        href={CASE_PATH}
        className="wrap group flex flex-col gap-3 py-5 md:flex-row md:items-center md:justify-between"
        data-track="case_study"
        data-track-label="proof_strip"
      >
        <span className="flex items-center gap-3">
          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${dark ? "bg-brand/15 text-brand" : "bg-white text-brand-700"}`}>
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className={dark ? "text-slate-200" : "text-ink"}>
            <span className="h-display text-xl md:text-2xl">{CASE_CALLS} AI calls</span>{" "}
            <span className={dark ? "text-slate-300" : "text-slate-600"}>
              {CASE_PERIOD} for {CASE_WHO}, and more on the way.
            </span>
          </span>
        </span>
        <span className={`inline-flex shrink-0 items-center gap-1 text-sm font-bold ${dark ? "text-brand-300" : "text-brand-700"}`}>
          Read the story <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </span>
      </Link>
    </section>
  );
}
