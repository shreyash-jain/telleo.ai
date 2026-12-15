# Self-hosted fonts

Variable woff2 subsets from Google Fonts, loaded by `src/lib/fonts.ts`. They live in the repo so
the build never depends on fonts.googleapis.com (a bad response from it broke a deploy on 2026-12-15).

Plus Jakarta Sans, Noto Sans Devanagari and JetBrains Mono are all under the SIL Open Font License 1.1
(https://openfontlicense.org).

`latin-ext` is needed for the ₹ sign (U+20B9).
