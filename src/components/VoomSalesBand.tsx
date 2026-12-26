/**
 * "Need the full CRM?" band. Telleo is the AI calling agent; full lead import, lead capture,
 * routing and messaging live in VoomSales (voomsales.com), our own sales CRM built by the same team.
 * Claims here follow docs/PRODUCT_FACTS.md §15.
 */
import { ArrowRight, FileSpreadsheet, Globe, Inbox, MessageCircle, PhoneCall, Shuffle, Users, Webhook } from "lucide-react";
import { voomsalesHref } from "@/lib/site";

const FEATURES = [
  { I: FileSpreadsheet, t: "Full lead import", d: "Bring in every list you already have from CSV or Excel, with duplicates flagged." },
  { I: Globe, t: "Lead capture from every source", d: "Meta lead ads, Google lead forms and website forms land in one place, as they arrive." },
  { I: Shuffle, t: "Scoring & routing", d: "Hot, warm and cold scores, and each lead routed to the right rep." },
  { I: MessageCircle, t: "WhatsApp inbox & messaging", d: "Every WhatsApp and email follow-up kept with the lead it belongs to." },
  { I: Users, t: "Pipelines, follow-ups & reports", d: "Owners, statuses, reminders and the manager reports your team uses daily." },
  { I: PhoneCall, t: "AI calling built in", d: "AI agents call new leads within minutes, from the team that builds Telleo." },
];

const SOURCES = [
  { I: Globe, t: "Meta ads" },
  { I: Globe, t: "Google forms" },
  { I: Webhook, t: "Website" },
  { I: FileSpreadsheet, t: "CSV import" },
];
const OUTS = [
  { I: Users, t: "Right rep" },
  { I: Inbox, t: "WhatsApp inbox" },
  { I: PhoneCall, t: "AI call" },
];

/** Leads from four sources flow into VoomSales, then out to a rep, the inbox and an AI call. */
function CrmFlow() {
  return (
    <div className="rounded-3xl border border-line bg-white p-5 shadow-[0_30px_60px_-40px_rgba(10,15,28,0.35)] md:p-7" aria-hidden>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 md:gap-5">
        <ul className="space-y-2">
          {SOURCES.map((s) => (
            <li key={s.t} className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-2 text-xs font-semibold text-slate-600">
              <s.I className="h-4 w-4 shrink-0 text-brand-700" /> {s.t}
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-center gap-2">
          <ArrowRight className="h-4 w-4 text-slate-400" />
          <div className="grid h-24 w-24 place-items-center rounded-2xl bg-ink text-center text-white shadow-lg md:h-28 md:w-28">
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-wide text-brand-300">CRM</p>
              <p className="h-display text-base md:text-lg">VoomSales</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400" />
        </div>
        <ul className="space-y-2">
          {OUTS.map((s) => (
            <li key={s.t} className="flex items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-800">
              <s.I className="h-4 w-4 shrink-0" /> {s.t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function VoomSalesBand({ placement = "home_crm_band" }: { placement?: string }) {
  return (
    <section className="wrap py-20 md:py-28" aria-labelledby="voomsales-heading">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <p className="eyebrow">Need the full CRM?</p>
          <h2 id="voomsales-heading" className="h-display mt-3 text-3xl md:text-[2.1rem] md:leading-tight">
            Telleo makes the calls. <span className="text-brand-700">VoomSales runs the pipeline.</span>
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-slate-600">
            For full lead import, lead capture from every ad and form, WhatsApp messaging and follow-ups, use
            VoomSales, our own sales CRM, built by the team behind Telleo, with AI calling already inside.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <li key={f.t} className="flex gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <f.I className="h-4.5 w-4.5" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-ink">{f.t}</span>
                  <span className="block text-sm text-slate-500">{f.d}</span>
                </span>
              </li>
            ))}
          </ul>
          <a
            href={voomsalesHref(placement)}
            className="btn btn-primary mt-9"
            data-track="voomsales"
            data-track-label={placement}
          >
            Explore VoomSales CRM <ArrowRight className="h-4 w-4" />
          </a>
          <p className="mt-3 text-sm text-slate-500">voomsales.com: lead capture, AI calling and WhatsApp in one CRM.</p>
        </div>
        <CrmFlow />
      </div>
    </section>
  );
}
