"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { track } from "@/lib/track";
import { CALLS, SAMPLE_LANGS, type SampleLang } from "@/content/voiceSamples";
import type { IconName } from "@/content/types";
import { Icon } from "./ui";

const LANG_ORDER: SampleLang[] = ["hi", "en", "bn"];
const PX_PER_SEC = 45;

type Item = { slug: string; label: string; summary: string; icon: IconName };

/**
 * Every use case in one row that glides past without stopping. Hover, keyboard focus or a playing sample holds
 * it still, and it can be dragged. The list is drawn twice so the loop has no seam; the copy is hidden from
 * screen readers and the tab order.
 */
export function UseCaseSlider({ items }: { items: Item[] }) {
  // Spread the cards that have a sample call through the row, so one is always in view.
  const hasSample = (slug: string) => CALLS.some((c) => c.useCase === slug);
  const withCall = items.filter((x) => hasSample(x.slug));
  const without = items.filter((x) => !hasSample(x.slug));
  const ordered = Array.from({ length: Math.max(withCall.length, without.length) }, (_, n) => [withCall[n], without[n]]).flat().filter((x): x is Item => Boolean(x));

  const box = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const anim = useRef<Animation | null>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const drag = useRef<{ x: number; time: number; moved: boolean } | null>(null);
  const [lang, setLang] = useState<SampleLang>("hi");
  const [still, setStill] = useState(false);
  const [hold, setHold] = useState(false);
  const [src, setSrc] = useState<string | null>(null);

  // One loop is exactly one copy of the list, at a constant speed on any screen.
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    const a = el.animate([{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }], { duration: (el.scrollWidth / 2 / PX_PER_SEC) * 1000, iterations: Infinity });
    anim.current = a;
    return () => { a.cancel(); anim.current = null; };
  }, []);

  useEffect(() => {
    if (hold || src) anim.current?.pause();
    else anim.current?.play();
  }, [hold, src]);

  // Native events on purpose: React can miss onPointerLeave when the icon under the cursor is swapped,
  // which left the row frozen after stopping a sample.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") setHold(true); };
    const leave = (e: PointerEvent) => { if (e.pointerType === "mouse") { setHold(false); drag.current = null; } };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointerenter", enter); el.removeEventListener("pointerleave", leave); };
  }, []);

  const moveTo = (ms: number) => {
    const a = anim.current;
    const loop = Number(a?.effect?.getTiming().duration);
    if (a && loop) a.currentTime = ((ms % loop) + loop) % loop;
  };

  const play = (slug: string, clip: string) => {
    const a = audio.current;
    if (!a) return;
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

  const card = (u: Item, copy: boolean) => {
    const clip = CALLS.find((c) => c.useCase === u.slug && c.lang === lang)?.src;
    const on = clip !== undefined && src === clip;
    const tab = copy ? -1 : undefined;
    const round = "grid h-11 w-11 shrink-0 place-items-center rounded-full transition";
    return (
      <li key={`${u.slug}${copy ? "-copy" : ""}`} aria-hidden={copy || undefined} className="mr-4 flex w-[19rem] shrink-0 flex-col rounded-2xl bg-white/[0.06] p-5">
        <Link href={`/use-cases/${u.slug}/`} tabIndex={tab} draggable={false} className="group flex-1">
          <span className="flex items-center gap-2.5 text-lg font-bold text-white group-hover:text-brand-300"><Icon name={u.icon} className="h-5 w-5 shrink-0 text-brand" /> {u.label}</span>
          <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-400">{u.summary}</span>
        </Link>
        <div className="mt-4 flex items-center gap-3 text-sm font-semibold text-slate-200">
          {clip ? (
            <>
              <button type="button" tabIndex={tab} onClick={() => play(u.slug, clip)} aria-label={`${on ? "Stop" : "Play"} the ${SAMPLE_LANGS[lang].label} sample call: ${u.label}`} className={`${round} bg-brand text-ink hover:bg-brand-300`}>
                {on ? <Pause className="pointer-events-none h-5 w-5 fill-current" /> : <Play className="pointer-events-none h-5 w-5 translate-x-[1px] fill-current" />}
              </button>
              {on ? "Playing sample" : "Hear a sample call"}
            </>
          ) : (
            <>
              <Link href={`/use-cases/${u.slug}/`} tabIndex={tab} draggable={false} aria-label={`See how ${u.label} works`} className={`${round} bg-white/10 text-white hover:bg-white/20`}><ArrowRight className="h-5 w-5" /></Link>
              See how it works
            </>
          )}
        </div>
      </li>
    );
  };

  return (
    <div role="region" aria-label="Use cases">
      <div className="wrap flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">What should your AI call about?</h2>
        <div role="group" aria-label="Sample call language" className="flex self-start rounded-full bg-white/[0.08] p-1">
          {LANG_ORDER.map((l) => (
            <button key={l} type="button" aria-pressed={l === lang} onClick={() => { audio.current?.pause(); setLang(l); }} className={`rounded-full px-4 py-1.5 text-sm font-bold transition ${l === lang ? "bg-white text-ink" : "text-slate-300 hover:text-white"}`}>
              {SAMPLE_LANGS[l].label}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={box}
        className={`mt-6 touch-pan-y select-none ${still ? "no-scrollbar overflow-x-auto" : "overflow-clip"} [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]`}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, time: Number(anim.current?.currentTime ?? 0), moved: false };
          setHold(true);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 6) d.moved = true;
          if (d.moved) moveTo(d.time - (dx / PX_PER_SEC) * 1000);
        }}
        onPointerUp={(e) => {
          if (e.pointerType !== "mouse") setHold(false);
          // Cleared after the click event, which must still see `moved`.
          setTimeout(() => { drag.current = null; }, 0);
        }}
        onPointerCancel={() => { setHold(false); drag.current = null; }}
        onClickCapture={(e) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); } }}
        onFocus={(e) => {
          if (!e.target.matches(":focus-visible")) return;
          setHold(true);
          const li = e.target.closest("li");
          if (li) moveTo(((li.offsetLeft - 120) / PX_PER_SEC) * 1000);
        }}
        onBlur={() => setHold(false)}
      >
        <ul ref={row} className="flex w-max will-change-transform">
          {ordered.map((u) => card(u, false))}
          {!still && ordered.map((u) => card(u, true))}
        </ul>
      </div>
      <audio ref={audio} preload="none" onPause={() => setSrc(null)} onEnded={() => setSrc(null)} />
    </div>
  );
}
