"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { track } from "@/lib/track";
import { CALLS, SAMPLE_LANGS, type SampleLang } from "@/content/voiceSamples";
import type { IconName } from "@/content/types";
import { Icon } from "./ui";

const LANG_ORDER: SampleLang[] = ["hi", "en", "bn"];
const AUTO_MS = 4000;

type Item = { slug: string; label: string; summary: string; icon: IconName };

/** Every use case as a swipeable card. Those with sample calls get a play button per language. */
export function UseCaseSlider({ items }: { items: Item[] }) {
  const hasSample = (slug: string) => CALLS.some((c) => c.useCase === slug);
  const ordered = [...items].sort((a, b) => Number(hasSample(b.slug)) - Number(hasSample(a.slug)));

  const row = useRef<HTMLUListElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const [src, setSrc] = useState<string | null>(null);

  const step = (dir: 1 | -1) => {
    const el = row.current;
    const card = el?.children[0] as HTMLElement | undefined;
    if (!el || !card) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    const atStart = el.scrollLeft <= 8;
    const left = dir === 1 && atEnd ? 0 : dir === -1 && atStart ? el.scrollWidth : el.scrollLeft + dir * (card.offsetWidth + 16);
    el.scrollTo({ left, behavior: "smooth" });
  };

  // Move along only while the row is on screen and nobody is using it.
  useEffect(() => {
    const el = row.current;
    if (!el || !auto || hover || src || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.5 });
    io.observe(el);
    const id = setInterval(() => { if (visible) step(1); }, AUTO_MS);
    return () => { io.disconnect(); clearInterval(id); };
  }, [auto, hover, src]);

  const play = (slug: string, lang: SampleLang, clip: string) => {
    const a = audio.current;
    if (!a) return;
    setAuto(false);
    if (src === clip) {
      a.pause();
      return;
    }
    document.querySelectorAll("audio").forEach((x) => x !== a && x.pause());
    a.src = clip;
    setSrc(clip);
    a.play().catch(() => setSrc(null));
    track("play_sample_call", { use_case: slug, lang, place: "home_slider" });
  };
  const arrow = "grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-200 transition hover:border-brand hover:text-white";

  return (
    <div
      role="region"
      aria-label="Use cases"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onTouchStart={() => setAuto(false)}
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">What should your AI call about?</h2>
          <p className="mt-1 text-sm text-slate-400">Nine use cases. Press play on a card to hear a sample call.</p>
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button type="button" aria-label="Previous use cases" className={arrow} onClick={() => { setAuto(false); step(-1); }}><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" aria-label="Next use cases" className={arrow} onClick={() => { setAuto(false); step(1); }}><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>

      <ul ref={row} className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1">
        {ordered.map((u) => {
          const samples = LANG_ORDER.flatMap((l) => CALLS.filter((c) => c.useCase === u.slug && c.lang === l));
          return (
            <li key={u.slug} className="flex w-[18.5rem] shrink-0 snap-start flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition hover:border-brand/60 hover:bg-white/[0.08]">
              <Link href={`/use-cases/${u.slug}/`} className="group flex-1">
                <span className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand text-ink"><Icon name={u.icon} className="h-5 w-5" /></span>
                  <span className="font-bold text-white group-hover:text-brand-300">{u.label}</span>
                </span>
                <span className="mt-3 block text-sm leading-relaxed text-slate-300">{u.summary}</span>
              </Link>
              <div className="mt-4 flex min-h-8 flex-wrap items-center gap-1.5">
                {samples.length > 0 ? samples.map((c) => {
                  const on = src === c.src;
                  return (
                    <button
                      key={c.src}
                      type="button"
                      onClick={() => play(u.slug, c.lang, c.src)}
                      aria-label={`${on ? "Stop" : "Play"} the ${SAMPLE_LANGS[c.lang].label} sample: ${u.label}`}
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-xs font-bold transition ${on ? "bg-brand text-ink" : "bg-white/10 text-white hover:bg-brand hover:text-ink"}`}
                    >
                      {on ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />} {SAMPLE_LANGS[c.lang].label}
                    </button>
                  );
                }) : (
                  <Link href={`/use-cases/${u.slug}/`} aria-label={`See how ${u.label} works`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-300 hover:text-white">See how it works <ArrowRight className="h-3.5 w-3.5" /></Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <audio ref={audio} preload="none" onPause={() => setSrc(null)} onEnded={() => setSrc(null)} />
    </div>
  );
}
