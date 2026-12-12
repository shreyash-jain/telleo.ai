import { TryAiCall } from "@/components/TryAiCall";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/components/PageShell";
import { LANGUAGES } from "@/lib/aiDemoCall";
import { SITE } from "@/lib/site";

// First built as the exhibition QR page; now also linked from the home page, so it is indexed.
export const metadata = pageMetadata("/try-ai-call/");

export default function Page() {
  return (
    <main className="relative min-h-[calc(100svh-4rem)] overflow-hidden bg-ink text-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Try a free AI call in your language",
          description: "Hear a Telleo AI admission counsellor on your own phone. Pick your institute and a language, then call.",
          url: `${SITE}/try-ai-call/`,
          isPartOf: { "@id": `${SITE}/#website` },
          about: { "@id": `${SITE}/#app` },
          inLanguage: "en-IN",
          mentions: LANGUAGES.map((l) => ({ "@type": "Language", name: l.label })),
        }}
      />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="glow-brand pointer-events-none absolute -left-40 top-10 h-[32rem] w-[32rem] opacity-60" />
      <div className="wrap relative mx-auto max-w-xl py-8 md:py-14">
        <TryAiCall />
      </div>
    </main>
  );
}
