import Link from "next/link";
import { BlogShell, postMetadata, Callout, InlineCta, Steps, Table, WhereTelleoFits } from "@/components/BlogShell";
import { REAL_CALLS } from "@/content/realCalls";

export const metadata = postMetadata("hindi-ai-calling-agent");

/** A real recording with the lines between two timestamps, read from the same data as /call-recordings/. */
function RealClip({ slug, from, to, note }: { slug: string; from: number; to: number; note: string }) {
  const call = REAL_CALLS.find((c) => c.slug === slug);
  if (!call) throw new Error(`Unknown recording ${slug}`);
  const turns = call.turns.filter((t) => t.t >= from && t.t <= to);
  if (turns.length === 0) throw new Error(`No lines between ${from}s and ${to}s in ${slug}`);
  const at = `${Math.floor(from / 60)}:${String(Math.floor(from % 60)).padStart(2, "0")}`;
  return (
    <figure className="not-prose rounded-2xl border border-line bg-paper p-5">
      <figcaption>
        <p className="font-bold text-ink">{call.title}</p>
        <p className="mt-1 text-sm text-slate-500">{call.industry} · {call.languages.join(", ")} · {call.outcome}. This part starts at {at}.</p>
      </figcaption>
      <audio controls preload="none" src={`${call.src}#t=${Math.floor(from)}`} className="mt-4 w-full" aria-label={`Recording: ${call.title}`} />
      <dl className="mt-4 space-y-3 text-[0.95rem] leading-relaxed">
        {turns.map((t) => (
          <div key={t.t}>
            <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">{t.who === "agent" ? "AI agent" : "Caller"}</dt>
            <dd className="text-slate-800">
              <span lang="hi">{t.text}</span>
              {t.en && <span className="block text-sm italic text-slate-500">{t.en}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-slate-600">{note} <Link href={`/call-recordings/#${slug}`} className="font-semibold text-brand-700 underline">Full transcript</Link></p>
    </figure>
  );
}

export default function Page() {
  return (
    <BlogShell
      slug="hindi-ai-calling-agent"
      takeaways={[
        "A Hindi AI calling agent phones your leads, talks in everyday Hindi or Hinglish, asks your questions and books the next step.",
        "Judge it on real phone calls. This page has three real recordings, with personal details beeped out.",
        "Good phone Hindi means verbs that match the voice, “आप” throughout, and English words like fees and demo left in English.",
        "Telleo costs ₹4 a minute on a ₹10,000-a-year API plan that includes one AI calling agent, excluding GST, with calls on our phone lines.",
      ]}
      toc={[
        { id: "what", label: "What it is" },
        { id: "recordings", label: "Hear real Hindi calls" },
        { id: "good-hindi", label: "What good phone Hindi sounds like" },
        { id: "script", label: "A Hindi script to copy" },
        { id: "cost", label: "What it costs" },
        { id: "setup", label: "How to set one up" },
        { id: "faq", label: "FAQ" },
      ]}
      faqs={[
        { q: "Can AI make phone calls in Hindi?", a: "Yes. A Hindi AI calling agent listens, understands and replies in Hindi on a normal phone call. You can hear three real Telleo calls on this page, including one where the caller asks to switch from English to Hindi and the agent does." },
        { q: "How much does a Hindi AI calling agent cost?", a: "Telleo's API plan is ₹10,000 a year, including one AI calling agent, then ₹4 a minute, billed in 30-second pulses. Enterprise volumes get custom pricing. Prices exclude 18% GST and are for standard voices. Calls run on our phone lines; a virtual number is ₹250 a month." },
        { q: "Does it understand Hinglish?", a: "Yes. Most business calls in India mix Hindi and English, so Telleo has a Hinglish option as well as Hindi and English. Test it with your own product names, because those are the words any system is most likely to get wrong." },
        { q: "Which other Indian languages does Telleo speak?", a: "Besides Hindi, English and Hinglish, Telleo speaks Tamil, Telugu, Marathi, Bengali, Gujarati, Kannada, Malayalam, Punjabi and Odia." },
        { q: "Can I try a Hindi AI call for free?", a: "Yes. Open telleo.ai/try-ai-call/, type your institute's name, pick Hindi and call the number shown. Telleo also has a 7-day free trial with 50 credits, about 10 minutes of AI calling." },
      ]}
    >
      <h2 id="what">What is a Hindi AI calling agent?</h2>
      <p>
        A Hindi AI calling agent is software that makes and answers phone calls in spoken Hindi. It asks the questions you give it, answers from facts you approve, and records the result: interested, call back, meeting booked or not interested. Unlike a recorded message, it listens and replies to what the person says. If the idea is new to you, start with <Link href="/blog/what-is-an-ai-voice-agent/">what an AI voice agent is</Link>.
      </p>
      <p>
        Businesses use one to call new enquiries quickly, qualify them, remind people about fees or appointments, and pass interested callers to a person. Telleo can call a new lead in about a minute.
      </p>

      <h2 id="recordings">Hear real Hindi AI calls</h2>
      <p>
        These are recordings of real phone calls made by Telleo agents, not studio samples. Names, emails and phone numbers are beeped out and long silences are shortened.
      </p>
      <RealClip slug="english-to-hindi-switch" from={84} to={93} note="The call began in English. The caller asked for Hindi and the agent changed language in its next reply." />
      <RealClip slug="admissions-father-hinglish" from={246} to={265} note="The agent did not know the batch start date, so it said so and left the answer to an advisor." />
      <RealClip slug="admissions-grandmother-hindi" from={269} to={281} note="The caller gave a rough time, “2:00-2:30”, and the agent confirmed one exact time before ending the call." />
      <p>There are more on the <Link href="/call-recordings/">call recordings page</Link>, each with the full transcript.</p>

      <h2 id="good-hindi">What good phone Hindi sounds like</h2>
      <p>Many systems can read Hindi aloud. Sounding right on a call is harder. Listen for these points in any vendor&apos;s demo:</p>
      <Table
        head={["Listen for", "Sounds right", "Sounds wrong"]}
        rows={[
          ["Verb matches the voice", "Female voice: “मैं बात कर रही हूँ”", "Female voice: “मैं बात कर रहा हूँ”"],
          ["Everyday words", "“आपकी enquiry के बारे में”", "“आपकी पूछताछ के संदर्भ में”"],
          ["Respect", "“आप” in every sentence", "Switching between “आप” and “तुम”"],
          ["Short replies", "Carries on after “हाँ” or “अच्छा”", "Stops or starts again"],
          ["Unknown answers", "“मैं check करके बताती हूँ”", "Makes up a date or a price"],
        ]}
      />
      <p>Our <Link href="/blog/hinglish-voice-ai/">Hinglish voice AI guide</Link> turns this into a 10-point listening test you can score.</p>

      <h2 id="script">A Hindi AI calling script you can copy</h2>
      <p>This example is for a coaching institute calling a new enquiry. The institute is made up. Write Hindi in Devanagari and keep common English words in English, because Indian voice engines pronounce that mix best.</p>
      <blockquote>
        <p lang="hi"><strong>Opening:</strong> नमस्ते, मैं Example Academy की AI assistant बोल रही हूँ। आपने हमारी classes के बारे में enquiry की थी। क्या अभी दो minute बात हो सकती है?</p>
        <p lang="hi"><strong>Question 1:</strong> बच्चा अभी कौन सी class में है?</p>
        <p lang="hi"><strong>Question 2:</strong> आपको online classes चाहिए या centre पर?</p>
        <p lang="hi"><strong>If they ask about fees:</strong> Fees course के हिसाब से होती है। हमारे counsellor आपको पूरी जानकारी दे देंगे।</p>
        <p lang="hi"><strong>Next step:</strong> Counsellor से बात करने के लिए कल सुबह ठीक रहेगा या शाम?</p>
        <p lang="hi"><strong>If they are not interested:</strong> कोई बात नहीं। आपके समय के लिए धन्यवाद, नमस्ते।</p>
      </blockquote>
      <p>Ask one question at a time, and tell the agent what to do when it does not know an answer. The <Link href="/blog/ai-calling-script-template/">AI calling script guide</Link> has more templates.</p>

      <InlineCta title="Hear it on your own phone">
        Type your institute&apos;s name, choose Hindi and call. <Link href="/try-ai-call/" className="font-semibold text-brand-700 underline">Try a free Hindi AI call</Link>
      </InlineCta>

      <h2 id="cost">What does Hindi AI calling cost?</h2>
      <p>
        Telleo&apos;s API plan is ₹10,000 a year with one AI calling agent, then ₹4 a minute, billed in 30-second pulses. Here is the calling cost for conversations that last exactly 90 seconds:
      </p>
      <Table
        caption="Calling charges only, at ₹4 a minute. Excludes the ₹10,000 yearly plan, 18% GST and DLT registration."
        head={["Connected calls", "Minutes", "Cost"]}
        rows={[
          ["100", "150", "₹600"],
          ["1,000", "1,500", "₹6,000"],
          ["5,000", "7,500", "₹30,000"],
        ]}
      />
      <p>Plans (₹10,000 a year, Dashboard or API, then ₹4 a minute) are on the <Link href="/pricing/">pricing page</Link>. To compare vendors, use our <Link href="/blog/ai-calling-cost-india/">AI calling cost guide</Link> and the <Link href="/blog/best-ai-calling-agents-india/">11 India-built AI calling agents we scored</Link>.</p>

      <h2 id="setup">How to set up a Hindi calling agent</h2>
      <Steps
        items={[
          { title: "Pick one job", body: "Start with new enquiries for one product or branch. One clear job is easier to test." },
          { title: "Write the facts", body: "List what the agent may say about prices, timings and locations, and what it must leave to a person." },
          { title: "Choose the voice", body: "Listen to several voices with your own opening line. Check that the verbs match a male or female voice." },
          { title: "Call yourself first", body: "Interrupt it, answer with only “हाँ”, ask something it does not know, and try a noisy street." },
          { title: "Start small", body: "Call a small group of recent enquiries, read every transcript, fix the script, then add more." },
        ]}
      />
      <Callout title="Before you call" tone="warn">
        Commercial calls in India need DLT registration and a valid reason to contact the person, such as a recent enquiry. Read the <Link href="/blog/trai-dlt-rules-ai-calling/">TRAI and DLT guide</Link> first.
      </Callout>

      <WhereTelleoFits>
        <p>
          Telleo agents speak Hindi, English, Hinglish and 9 regional Indian languages, with 80+ voices to choose from. They call new leads in about a minute, ask your questions, book meetings and hand interested callers to your team with a transcript.
        </p>
        <p>
          See <Link href="/voices-and-languages/">voices and languages</Link>, or how it works for <Link href="/industries/education/">coaching institutes and schools</Link>.
        </p>
      </WhereTelleoFits>
    </BlogShell>
  );
}
