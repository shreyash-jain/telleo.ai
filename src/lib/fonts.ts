import localFont from "next/font/local";

/*
 * Fonts are committed in src/fonts, not fetched with next/font/google, so a Google Fonts hiccup
 * can't fail the build. Each subset is its own family, limited by unicode-range. In globals.css the
 * "-ext" families come first: otherwise the Arial fallback of the main family would supply the ₹ sign.
 */
const jakarta = localFont({ src: "../fonts/plus-jakarta-sans-latin.woff2", weight: "200 800", variable: "--font-jakarta", display: "swap" });
const jakartaExt = localFont({
  src: "../fonts/plus-jakarta-sans-latin-ext.woff2",
  weight: "200 800",
  variable: "--font-jakarta-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+1E00-1E9F, U+1EF2-1EFF, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});
const deva = localFont({
  src: "../fonts/noto-sans-devanagari-devanagari.woff2",
  weight: "100 900",
  variable: "--font-deva",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0900-097F, U+1CD0-1CF4, U+1CF7-1CF9, U+200C-200D, U+20A8, U+20B9, U+20F0, U+25CC, U+A830-A839, U+A8E0-A8FF, U+11B00-11B0A" }],
});
const mono = localFont({ src: "../fonts/jetbrains-mono-latin.woff2", weight: "100 800", variable: "--font-jb", display: "swap", adjustFontFallback: false });
const monoExt = localFont({
  src: "../fonts/jetbrains-mono-latin-ext.woff2",
  weight: "100 800",
  variable: "--font-jb-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+1E00-1E9F, U+1EF2-1EFF, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

export const fontVariables = [jakarta, jakartaExt, deva, mono, monoExt].map((f) => f.variable).join(" ");
