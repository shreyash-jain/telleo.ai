"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Languages, Pause, Play, ShieldCheck } from "lucide-react";
import { track } from "@/lib/track";
import { REAL_CALLS } from "@/content/realCalls";

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Redacted text: [name], [email] and [phone] become a small "beeped" chip. */
function Redacted({ text }: { text: string }) {
  const parts = text.split(/(\[(?:name|email|phone|number|place)\])/g);
  return (
    <>
      {parts.map((p, i) =>
        /^\[(name|email|phone|number|place)\]$/.test(p) ? (
          <span key={i} className="mx-0.5 inline-block rounded bg-white/15 px-1.5 text-[0.75em] font-semibold uppercase tracking-wider text-slate-300" title="Beeped for privacy">
            {p.slice(1, -1)} beeped
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

/**
 * Real recorded Telleo calls with a transcript that follows the audio.
 * `compact` (home page) shows fewer details; /call-recordings/ shows the moments list too.
 */
export function RealCalls({ compact = false, initial }: { compact?: boolean; initial?: string }) {
  const [slug, setSlug] = useState(initial ?? REAL_CALLS[0].slug);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [showEn, setShowEn] = useState(true);
  const audio = useRef<HTMLAudioElement>(null);
  const list = useRef<HTMLOListElement>(null);

  const call = REAL_CALLS.find((c) => c.slug === slug)!;
  const active = call.turns.reduce((k, turn, i) => (turn.t <= t + 0.05 ? i : k), -1);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.pause();
    a.currentTime = 0;
    setT(0);
    setPlaying(false);
    list.current?.scrollTo({ top: 0 });
  }, [slug]);

  // Keep the spoken line in view inside the transcript, never scrolling the page.
  useEffect(() => {
    const ol = list.current;
    const li = ol?.children[active] as HTMLElement | undefined;
    if (!ol || !li || !playing) return;
    const top = li.offsetTop - ol.offsetTop;
    if (top < ol.scrollTop || top + li.offsetHeight > ol.scrollTop + ol.clientHeight) {
      ol.scrollTo({ top: Math.max(0, top - 16), behavior: "smooth" });
    }
  }, [active, playing]);

  const play = (a: HTMLAudioElement) => {
    a.play();
    track("play_real_call", { call: slug });
  };
  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) play(a);
    else a.pause();
  };
  const seek = (secs: number) => {
    const a = audio.current;
    if (!a) return;
    a.currentTime = secs;
    setT(secs);
    if (a.paused) play(a);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 [&>*]:min-w-0">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Recorded calls</p>
        <div role="tablist" aria-label="Recorded calls" className="no-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 lg:flex-col">
          {REAL_CALLS.map((c) => {
            const on = c.slug === slug;
            return (
              <button
                key={c.slug}
                role="tab"
                aria-selected={on}
                type="button"
                onClick={() => setSlug(c.slug)}
                className={`w-64 shrink-0 rounded-2xl border px-4 py-3 text-left transition lg:w-auto lg:px-5 lg:py-4 ${on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-slate-300"}`}
              >
                <span className="flex flex-wrap items-center gap-1.5">
                  {c.languages.map((l) => (
                    <span key={l} className={`rounded-full px-2 py-0.5 text-[0.68rem] font-bold uppercase tracking-wider ${on ? "bg-brand text-ink" : "bg-brand-50 text-brand-800"}`}>{l}</span>
                  ))}
                  <span className={`text-xs ${on ? "text-slate-400" : "text-slate-500"}`}>{mmss(c.secs)}</span>
                </span>
                <span className="mt-1.5 block font-bold leading-snug">{c.title}</span>
                {!compact && <span className={`mt-1 hidden text-sm leading-snug lg:block ${on ? "text-slate-300" : "text-slate-500"}`}>{c.industry} · {c.outcome}</span>}
              </button>
            );
          })}
        </div>
        <p className="mt-5 flex max-w-sm gap-2 text-sm leading-relaxed text-slate-500">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
          Real calls made by Telleo AI agents. Names, emails and phone numbers are beeped out, and long silences shortened.
        </p>
      </div>

      <figure className="self-start overflow-hidden rounded-2xl bg-ink text-white shadow-[0_30px_70px_-40px_rgba(10,15,28,0.7)]">
        <figcaption className="border-b border-white/10 p-4 sm:p-5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause the recording" : "Play the recording"}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-ink transition hover:bg-brand-300"
            >
              {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-[1px]" />}
            </button>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{call.title}</p>
              <p className="truncate text-sm text-slate-400">AI agent {call.agent} · {call.industry} · {call.outcome}</p>
              <div className="mt-2 flex items-center gap-3">
                <input
                  type="range"
                  min={0}
                  max={call.secs}
                  step={0.1}
                  value={Math.min(t, call.secs)}
                  onChange={(e) => seek(Number(e.target.value))}
                  aria-label="Seek"
                  className="h-1 flex-1 cursor-pointer accent-[#14c47c]"
                />
                <span className="font-mono text-xs text-slate-400">{mmss(t)} / {mmss(call.secs)}</span>
              </div>
            </div>
          </div>
          {!compact && (
            <ul className="no-scrollbar mt-4 flex gap-2 overflow-x-auto" aria-label="Key moments">
              {call.moments.map((m) => (
                <li key={m.t} className="shrink-0">
                  <button type="button" onClick={() => seek(m.t)} className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-300 transition hover:border-brand hover:text-white">
                    <span className="font-mono text-brand-300">{mmss(m.t)}</span> {m.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </figcaption>
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2 text-xs text-slate-400 sm:px-5">
          <span>Tap a line to jump there</span>
          {call.turns.some((x) => x.en) && (
            <button type="button" onClick={() => setShowEn((v) => !v)} className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 hover:text-white" aria-pressed={showEn}>
              <Languages className="h-3.5 w-3.5" /> {showEn ? "Hide" : "Show"} English translation
            </button>
          )}
        </div>
        <ol ref={list} className="no-scrollbar relative max-h-[24rem] space-y-2.5 overflow-y-auto p-4 sm:p-5" lang={call.lang}>
          {call.turns.map((turn, i) => (
            <li key={i} className={`flex ${turn.who === "agent" ? "justify-start" : "justify-end"}`}>
              <button
                type="button"
                onClick={() => seek(turn.t)}
                className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-left text-[0.95rem] leading-relaxed transition ${turn.who === "agent" ? "rounded-tl-md bg-white/[0.07]" : "rounded-tr-md bg-brand/15"} ${i === active ? "opacity-100 ring-1 ring-brand/60" : t > 0 ? "opacity-55 hover:opacity-90" : "opacity-90 hover:opacity-100"}`}
              >
                <span className={`mb-0.5 block text-[0.68rem] font-bold uppercase tracking-wider ${turn.who === "agent" ? "text-brand-300" : "text-slate-400"}`}>
                  {turn.who === "agent" ? `AI agent · ${mmss(turn.t)}` : `Caller · ${mmss(turn.t)}`}
                </span>
                <Redacted text={turn.text} />
                {showEn && turn.en && (
                  <span lang="en" className="mt-1 block text-[0.82rem] italic text-slate-400"><Redacted text={turn.en} /></span>
                )}
              </button>
            </li>
          ))}
        </ol>
        <p className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-slate-400 sm:px-5">
          {call.edits} Phone-line audio (8 kHz), as the carrier records it.
        </p>
        <audio
          ref={audio}
          src={call.src}
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
        />
      </figure>

      {compact && (
        <div className="lg:col-span-2">
          <Link href="/call-recordings/" className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-800">
            All recordings with full transcripts and key moments <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
