/**
 * Christmas & New Year decorations.
 *
 * The site is a static export, so the season is decided in the browser: an inline
 * script in <head> (FESTIVE_SCRIPT) sets `data-festive` on <html> from 23 Dec to 6 Jan,
 * before first paint. Everything here carries `festive-only`, which globals.css hides
 * unless that attribute is set, so nothing shifts on load and the site goes back to
 * normal on 7 Jan without a redeploy. Preview any day with `?festive=1` (or `=0` to hide).
 */
import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { bookHref } from "@/lib/site";

export const FESTIVE_SCRIPT = `(function(){try{var q=location.search.match(/[?&]festive=([01])/),d=new Date(),m=d.getMonth(),t=d.getDate(),on=q?q[1]==="1":(m===11&&t>=23)||(m===0&&t<=6);if(on)document.documentElement.setAttribute("data-festive","")}catch(e){}})()`;

/* Fixed flake positions so server and client render the same markup. */
const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 3 + ((i * 7) % 5),
  dur: 9 + ((i * 13) % 11),
  delay: -((i * 17) % 19),
  drift: ((i % 5) - 2) * 14,
}));

/** Light snowfall over the page. Ignores clicks; off for reduced motion. */
export function Snowfall() {
  return (
    <div aria-hidden className="festive-only snowfall pointer-events-none fixed inset-0 z-[45] overflow-hidden">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            ["--drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

/** Santa hat that sits on the logo mark in the nav. */
export function SantaHat({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 40" className={`festive-only pointer-events-none ${className}`}>
      <path d="M6 30 C10 14 22 4 36 6 C42 7 45 14 44 22 L40 22 C39 17 36 14 32 15 C26 17 24 24 24 30 Z" fill="#e23b3b" />
      <path d="M32 15 C36 14 39 17 40 22 L44 22 C45 14 42 7 36 6 C38 9 37 13 32 15 Z" fill="#b92727" />
      <rect x="3" y="27" width="26" height="8" rx="4" fill="#ffffff" />
      <circle cx="42" cy="24" r="4.5" fill="#ffffff" />
    </svg>
  );
}

const BULBS = ["#ef4444", "#f5a524", "#14c47c", "#3b82f6", "#f5a524", "#7c6cf2"];

/** String of fairy lights hanging under the nav bar. */
export function FairyLights() {
  return (
    <div aria-hidden className="festive-only pointer-events-none absolute inset-x-0 top-full h-4 overflow-hidden">
      <svg className="h-4 w-full" preserveAspectRatio="none" viewBox="0 0 1200 16">
        <path d="M0 2 Q 50 12 100 2 T 200 2 T 300 2 T 400 2 T 500 2 T 600 2 T 700 2 T 800 2 T 900 2 T 1000 2 T 1100 2 T 1200 2" fill="none" stroke="#475569" strokeOpacity="0.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute inset-x-0 top-0 flex justify-around">
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            className="fairy-bulb mt-[5px] block h-2 w-1.5 rounded-full"
            style={{ background: BULBS[i % BULBS.length], color: BULBS[i % BULBS.length], animationDelay: `${(i % 4) * 0.4}s` }}
          />
        ))}
      </div>
    </div>
  );
}

/** The Christmas tree illustration: brand-green tiers, ornaments, a Telleo call-bubble topper and gifts. */
export function ChristmasTree({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 300" className={className} role="img" aria-label="A Christmas tree decorated with Telleo call bubbles and gifts">
      {/* snow ground */}
      <ellipse cx="160" cy="282" rx="150" ry="14" fill="#ffffff" fillOpacity="0.12" />
      {/* trunk */}
      <rect x="148" y="236" width="24" height="34" rx="4" fill="#7c4a2d" />
      {/* tiers */}
      <path d="M160 150 L262 250 Q160 266 58 250 Z" fill="#0a8656" />
      <path d="M160 104 L238 192 Q160 206 82 192 Z" fill="#0ea86a" />
      <path d="M160 62 L214 136 Q160 148 106 136 Z" fill="#14c47c" />
      {/* snow on tiers */}
      <path d="M58 250 Q160 266 262 250 Q240 242 220 248 Q190 240 160 248 Q130 240 100 248 Q80 242 58 250 Z" fill="#ffffff" fillOpacity="0.85" />
      <path d="M82 192 Q160 206 238 192 Q220 185 200 190 Q180 183 160 190 Q140 183 120 190 Q100 185 82 192 Z" fill="#ffffff" fillOpacity="0.85" />
      <path d="M106 136 Q160 148 214 136 Q200 130 185 134 Q172 128 160 134 Q148 128 135 134 Q120 130 106 136 Z" fill="#ffffff" fillOpacity="0.85" />
      {/* tinsel */}
      <path d="M112 120 Q160 132 200 112" fill="none" stroke="#f5a524" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
      <path d="M96 176 Q160 190 226 166" fill="none" stroke="#f5a524" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
      <path d="M76 232 Q160 246 248 222" fill="none" stroke="#f5a524" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
      {/* ornaments */}
      {[
        [138, 112, "#ef4444"], [184, 124, "#3b82f6"], [118, 164, "#f5a524"], [170, 170, "#ef4444"],
        [206, 182, "#7c6cf2"], [100, 222, "#3b82f6"], [146, 226, "#7c6cf2"], [196, 232, "#f5a524"], [236, 238, "#ef4444"],
      ].map(([x, y, c], i) => (
        <g key={i}>
          <circle cx={x as number} cy={y as number} r="7" fill={c as string} />
          <circle cx={(x as number) - 2.5} cy={(y as number) - 2.5} r="2" fill="#ffffff" fillOpacity="0.6" />
        </g>
      ))}
      {/* topper: Telleo call bubble with a glow */}
      <circle cx="160" cy="40" r="30" fill="#f5a524" fillOpacity="0.18" />
      <g transform="translate(138 18) scale(0.7)">
        <circle cx="34" cy="30" r="26" fill="#f5a524" />
        <path d="M12.5 40.5 L6 60 L28 53.2 Z" fill="#f5a524" stroke="#f5a524" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="24.5" cy="37.2" r="3.9" fill="#0A0F1C" />
        <rect x="31" y="25.5" width="7.6" height="15.6" rx="3.8" fill="#0A0F1C" />
        <rect x="42.2" y="16.5" width="7.6" height="24.6" rx="3.8" fill="#0A0F1C" />
      </g>
      {/* gifts */}
      <g>
        <rect x="64" y="246" width="44" height="34" rx="4" fill="#ef4444" />
        <rect x="82" y="246" width="8" height="34" fill="#ffffff" />
        <rect x="64" y="258" width="44" height="7" fill="#ffffff" />
        <path d="M86 246 C78 234 68 240 80 246 M86 246 C94 234 104 240 92 246" fill="none" stroke="#ffffff" strokeWidth="3" />
      </g>
      <g>
        <rect x="214" y="254" width="40" height="26" rx="4" fill="#3b82f6" />
        <rect x="230" y="254" width="7" height="26" fill="#f5a524" />
        <path d="M233 254 C226 244 218 248 228 254 M233 254 C240 244 248 248 238 254" fill="none" stroke="#f5a524" strokeWidth="3" />
      </g>
      <g>
        <rect x="178" y="262" width="30" height="18" rx="3" fill="#7c6cf2" />
        <rect x="190" y="262" width="6" height="18" fill="#ffffff" />
      </g>
      {/* sparkles */}
      {[[60, 70], [262, 96], [40, 170], [286, 180], [220, 40]].map(([x, y], i) => (
        <path key={i} className="festive-twinkle" style={{ animationDelay: `${i * 0.5}s` }} d={`M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2} Z`} fill="#ffffff" />
      ))}
    </svg>
  );
}

/** Home-page holiday band. */
export function HolidayBand() {
  return (
    <section className="festive-only relative overflow-hidden bg-gradient-to-br from-[#0b2a1d] via-ink to-[#2a0f14] text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-rose/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-brand/20 blur-3xl" />
      <div className="wrap relative grid items-center gap-10 py-16 md:grid-cols-[1.2fr_1fr] md:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber">
            Season&rsquo;s greetings from Telleo
          </p>
          <h2 className="h-display mt-5 text-3xl md:text-[2.6rem] md:leading-tight">
            Leads don&rsquo;t take a Christmas break.
            <br />
            <span className="text-brand">Neither does your AI agent.</span>
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-slate-300">
            Enquiries keep arriving while your team is on holiday leave. Telleo calls each new lead within your
            calling hours, qualifies it and books the meeting, so January starts with a full calendar instead of a
            backlog.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href={bookHref()} className="btn btn-primary" data-track="book_demo" data-track-label="holiday_band">
              Book a demo <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/try-ai-call/" className="btn btn-ghost-dark" data-track="try_ai_call_holiday">
              <PhoneCall className="h-4 w-4 text-brand" /> Try a free AI call
            </Link>
          </div>
          <p className="mt-6 text-sm text-slate-400">Merry Christmas and a happy New Year from all of us at Telleo.</p>
        </div>
        <ChristmasTree className="mx-auto w-full max-w-sm" />
      </div>
    </section>
  );
}

/** Small greeting line for the footer. */
export function FooterGreeting() {
  return (
    <p className="festive-only mt-6 flex items-center gap-2 text-sm text-slate-300">
      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5">
        <path d="M12 3 L18 12 H15 L19 18 H5 L9 12 H6 Z" fill="#14c47c" />
        <rect x="10.5" y="18" width="3" height="3" fill="#7c4a2d" />
        <circle cx="12" cy="3" r="1.6" fill="#f5a524" />
      </svg>
      Merry Christmas and a happy New Year from the Telleo team.
    </p>
  );
}
