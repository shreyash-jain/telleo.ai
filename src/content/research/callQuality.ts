/**
 * Data behind /research/what-makes-ai-calls-sound-natural-2026/.
 * Our own AI calls, 3–9 December 2026 (India time), answered calls where the person spoke.
 * Rates and daily figures: one Hindi admissions campaign, so the same agent is compared with itself.
 * Public CSV: public/research/ai-call-quality-december-2026.csv (keep the two in step).
 */
export const QUALITY_SLUG = "what-makes-ai-calls-sound-natural-2026";
export const QUALITY_CSV = "/research/ai-call-quality-december-2026.csv";
export const QUALITY_PUBLISHED = "2026-12-10";
export const QUALITY_UPDATED = "2026-12-10";
export const CALLS_ALL = "14,442";
export const CALLS_CAMPAIGN = "13,717";

/** Share of calls per day, in %. The repeat fix went live on the evening of 4 December, the stray-word fix on 9 December. */
export const DAILY = [
  { day: "3 Dec", calls: 1410, repeat: 8.2, stray: 8.4, silence: 2.0 },
  { day: "4 Dec", calls: 2059, repeat: 6.2, stray: 5.9, silence: 0.8 },
  { day: "5 Dec", calls: 921, repeat: 3.7, stray: 4.8, silence: 1.3 },
  { day: "6 Dec", calls: 2960, repeat: 3.7, stray: 6.1, silence: 4.0 },
  { day: "7 Dec", calls: 1692, repeat: 3.5, stray: 7.6, silence: 4.3 },
  { day: "8 Dec", calls: 1789, repeat: 3.2, stray: 8.0, silence: 4.8 },
  { day: "9 Dec", calls: 2886, repeat: 5.3, stray: 0.03, silence: 5.0 },
];

/** First reply to "Which course: BBA, BCA, Polytechnic or B.Tech?", random sample of 1,000 calls, in %. */
export const COURSE_REPLIES = [
  { label: "Just “haan” or “theek hai”", value: 18.2 },
  { label: "Nothing more, or hung up", value: 17.8 },
  { label: "Unclear or off topic", value: 16.3 },
  { label: "Named a course", value: 14.9, named: true },
  { label: "Not interested", value: 13.2 },
  { label: "It’s for someone else", value: 6.7 },
  { label: "Asked something else", value: 4.7 },
  { label: "Asked what it meant", value: 4.6 },
  { label: "Undecided, or call later", value: 3.6 },
];
