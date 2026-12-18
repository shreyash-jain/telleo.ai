"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Headphones, Pause, Play } from "lucide-react";
import { track } from "@/lib/track";
import { LANGUAGES } from "@/lib/aiDemoCall";
import { REAL_CALLS } from "@/content/realCalls";

/** The moment each real call opens on, with a headline for it. */
const PICKS = [
  { slug: "admissions-grandmother-hindi", from: 217, lang: "Hindi", hook: "“Fees तो बहुत है।” The AI offers a lower-cost course." },
  { slug: "english-to-hindi-switch", from: 84, lang: "English, then Hindi", hook: "The caller asks for Hindi. The AI switches." },
  { slug: "real-estate-owner-hinglish", from: 106, lang: "Hindi and English", hook: "“Why would I talk to a human?” It still books the demo." },
  { slug: "crm-demo-booking-english", from: 43, lang: "English", hook: "An impatient caller. The AI stays calm and books." },
  { slug: "admissions-father-hinglish", from: 246, lang: "Hindi and English", hook: "It doesn't know the date, so it doesn't guess." },
].map((p) => {
  const call = REAL_CALLS.find((c) => c.slug === p.slug);
  if (!call) throw new Error(`Unknown recording ${p.slug}`);
  return { ...p, call };
});

const COUNT = PICKS.length;
/** Languages with no public recording yet: visitors hear these live instead. */
const LIVE_LANGS = LANGUAGES.filter((l) => !["english", "hinglish", "hindi"].includes(l.code));
const BARS = Array.from({ length: 44 }, (_, n) => 22 + Math.round(78 * Math.abs(Math.sin(n * 1.7) * Math.cos(n * 0.45))));

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const beeped = (s: string) => s.replace(/\[(?:name|email|phone|number|place)\]/g, "(beep)");

/**
 * Home page hero: real recorded calls that slide past on their own, with links to a live call in other languages.
 * The filling bar at the bottom is the timer: when its CSS animation ends, the next slide comes in.
 * It waits while a recording is open, while a keyboard user is inside, and when paused.
 */
export function HeroCallSlider() {
  const [{ i, prev, dir }, setPos] = useState<{ i: number; prev: number | null; dir: 1 | -1 }>({ i: 0, prev: null, dir: 1 });
  /** Off until mounted, and stays off for people who ask for reduced motion. */
  const [auto, setAuto] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [playing, setPlaying] = useState(false);
  /** null until this slide is played. */
  const [t, setT] = useState<number | null>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => setAuto(!window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  const go = (n: number, d: 1 | -1 = n >= i ? 1 : -1) => {
    const next = (n + COUNT) % COUNT;
    if (next === i) return;
    audio.current?.pause();
    setPlaying(false);
    setT(null);
    setPos({ i: next, prev: i, dir: d });
  };

  const pick = PICKS[i];
  const start = (at: number) => {
    const a = audio.current;
    if (!a || !pick) return;
    document.querySelectorAll("audio").forEach((x) => x !== a && x.pause());
    if (!a.src.endsWith(pick.call.src)) a.src = pick.call.src;
    a.currentTime = at;
    setT(at);
    if (a.paused) {
      a.play().catch(() => setPlaying(false));
      track("play_real_call", { call: pick.slug, place: "hero" });
    }
  };

  const running = auto && !keyboard && t === null;

  const slide = (n: number) => {
    const p = PICKS[n];
    const mine = n === i;
    const now = mine ? t : null;
    const line = now === null ? p.call.turns.find((x) => x.t >= p.from) : p.call.turns.findLast((x) => x.t <= now + 0.05) ?? p.call.turns[0];
    const done = now === null ? 0 : now / p.call.secs;
    return (
      <>
        <p className="text-sm font-semibold text-slate-400">Recording {n + 1} of {COUNT}, in {p.lang}</p>
        <p className="mt-1.5 text-xl font-bold leading-snug text-white">{p.hook}</p>
        {line && (
          <div className="mt-4 border-l-2 border-brand/60 pl-4" lang={p.call.lang}>
            <p lang="en" className="text-xs font-semibold text-slate-400">{line.who === "agent" ? "AI agent" : "Caller"}</p>
            <p className="mt-0.5 line-clamp-2 leading-relaxed text-slate-100">{beeped(line.text)}</p>
            {line.en && <p lang="en" className="line-clamp-1 text-sm text-slate-400">{beeped(line.en)}</p>}
          </div>
        )}
        <div className="mt-auto flex items-center gap-4">
          <button
            type="button"
            onClick={() => (mine && playing ? audio.current?.pause() : start(now ?? p.from))}
            aria-label={mine && playing ? "Pause the recording" : `Play the recording: ${p.call.title}`}
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-brand pl-4 pr-5 font-bold text-ink transition hover:bg-brand-300"
          >
            {mine && playing ? <><Pause className="h-5 w-5 fill-current" /> Pause</> : <><Play className="h-5 w-5 fill-current" /> Listen</>}
          </button>
          <div className="relative h-8 min-w-0 flex-1 rounded focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-brand">
            <div className="flex h-full items-center justify-between" aria-hidden>
              {BARS.map((h, b) => (
                <span key={b} className={`w-[3px] rounded-full ${b / BARS.length < done ? "bg-brand" : "bg-white/25"} ${b % 2 ? "hidden sm:block" : ""}`} style={{ height: `${h}%` }} />
              ))}
            </div>
            <input
              type="range"
              min={0}
              max={p.call.secs}
              step={0.1}
              value={now ?? p.from}
              onChange={(e) => start(Number(e.target.value))}
              aria-label="Seek"
              aria-valuetext={mmss(now ?? p.from)}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </div>
          <span className="w-10 shrink-0 text-right text-sm tabular-nums text-slate-400">{mmss(now ?? p.call.secs)}</span>
        </div>
      </>
    );
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Real Telleo call recordings"
      onFocus={(e) => setKeyboard(e.target.matches(":focus-visible"))}
      onBlur={() => setKeyboard(false)}
      onTouchStart={(e) => {
        touchX.current = (e.target as HTMLElement).closest("input") ? null : e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const d = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1), d < 0 ? 1 : -1);
      }}
    >
      <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-2">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
          <h2 className="flex items-center gap-2.5 font-bold text-white"><Headphones className="h-5 w-5 text-brand" aria-hidden /> Real call recordings</h2>
          <Link href="/call-recordings/" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-slate-300 hover:text-white">Hear all <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="relative h-[18rem] overflow-hidden sm:h-[16.5rem]" style={{ "--dir": dir } as React.CSSProperties}>
          {Array.from({ length: COUNT }, (_, n) => (
            <div
              key={n}
              inert={n !== i}
              className={`absolute inset-0 flex flex-col px-5 pb-3 pt-5 sm:px-7 ${n === i ? (prev === null ? "" : "hero-slide-in") : n === prev ? "hero-slide-out" : "invisible"}`}
            >
              {slide(n)}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-1 px-5 pb-3 sm:px-7">
          <div className="flex flex-1 gap-1.5">
            {Array.from({ length: COUNT }, (_, n) => (
              <button key={n} type="button" onClick={() => go(n)} aria-label={`Call ${n + 1}: ${PICKS[n].lang}`} aria-current={n === i} className="flex h-8 flex-1 items-center">
                <span className="block h-1 w-full overflow-hidden rounded-full bg-white/20">
                  {n === i && (
                    auto
                      ? <span key={i} className="hero-timer block h-full rounded-full bg-brand" style={{ animationPlayState: running ? "running" : "paused" }} onAnimationEnd={() => go(i + 1, 1)} />
                      : <span className="block h-full rounded-full bg-brand" />
                  )}
                </span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setAuto((v) => !v)} aria-label={auto ? "Stop the slides moving" : "Let the slides move"} className="grid h-8 w-8 place-items-center rounded-full text-slate-400 transition hover:text-white">
            {auto ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
        </div>

        <div className="border-t border-white/10 px-5 py-4 sm:px-7">
          <p className="text-sm text-slate-400">Want another language? Pick one and talk to the AI live:</p>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {LIVE_LANGS.map((l) => (
              <li key={l.code}>
                <Link href={`/try-ai-call/?lang=${l.code}`} aria-label={`Try a live call in ${l.label}`} data-track="try_ai_call_hero_lang" className="block rounded-full bg-white/10 px-3 py-1.5 text-sm sm:px-2 font-semibold text-white transition hover:bg-brand hover:text-ink">
                  {l.nativeLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <audio
        ref={audio}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); setT(null); }}
        onTimeUpdate={(e) => { if (!e.currentTarget.paused) setT(e.currentTarget.currentTime); }}
      />
    </div>
  );
}
