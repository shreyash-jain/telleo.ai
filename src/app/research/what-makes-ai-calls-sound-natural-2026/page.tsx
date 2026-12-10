import Link from "next/link";
import { ResearchShell, KeyStat } from "@/components/research/ResearchShell";
import { BarChart, DataTable, Figure, SERIES, type BarRow } from "@/components/research/charts";
import {
  CALLS_ALL, CALLS_CAMPAIGN, COURSE_REPLIES, DAILY, QUALITY_CSV, QUALITY_PUBLISHED, QUALITY_SLUG, QUALITY_UPDATED,
} from "@/content/research/callQuality";
import { pageMetadata } from "@/components/PageShell";
import { SALES_EMAIL } from "@/lib/site";

export const metadata = pageMetadata(`/research/${QUALITY_SLUG}/`);

const pc = (n: number) => `${n < 0.1 ? n : n.toFixed(1)}%`;

/** Daily share of calls; blue = before the fix, green = after it. */
const daily = (key: "repeat" | "stray", firstAfter: number): BarRow[] =>
  DAILY.map((d, i) => ({
    label: d.day,
    value: d[key],
    series: i < firstAfter ? "india" : "telleo",
    display: pc(d[key]),
    note: `${d.calls.toLocaleString("en-IN")} calls`,
  }));

function BeforeAfterKey() {
  return (
    <div className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#4B5563]">
      {([["Before the fix", SERIES.india.color], ["After the fix", SERIES.telleo.color]] as const).map(([label, color]) => (
        <span key={label} className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-[3px]" style={{ backgroundColor: color }} aria-hidden="true" />
          {label}
        </span>
      ))}
    </div>
  );
}

const SOURCE = `Telleo, ${CALLS_CAMPAIGN} answered calls from one Hindi admissions campaign, 3–9 December 2026.`;

export default function Page() {
  return (
    <ResearchShell
      slug={QUALITY_SLUG}
      eyebrow="Telleo Research · Call quality"
      title={`What ${CALLS_ALL} AI Calls Taught Us About Sounding Natural`}
      dek="We checked a week of our own Hindi and Hinglish AI calls for the things that give a machine away: repeated lines, stray words, missed answers and long silences. Much of the confusion came from how the agent asked, and what it did when the answer was only “haan”."
      published={QUALITY_PUBLISHED}
      updated={QUALITY_UPDATED}
      sources={[]}
      disclosure={
        <>
          <strong className="text-ink">Disclosure.</strong> These are Telleo&apos;s own calls, measured by Telleo. They describe how
          one company&apos;s agents behaved in one week. They are not an industry benchmark, and they say nothing about sales
          results. We have included what did not improve. No caller or customer is identified. Questions? Write to{" "}
          <a href={`mailto:${SALES_EMAIL}`} className="font-semibold underline">{SALES_EMAIL}</a>.
        </>
      }
      dataset={{
        name: "AI call quality, December 2026",
        description: `Daily rates of repeated lines and stray half-words in ${CALLS_CAMPAIGN} Hindi AI calls (3–9 December 2026), before-and-after rates including long silences timed from 2,000 recordings, and how 1,000 callers replied to a multiple-choice question.`,
        csv: QUALITY_CSV,
        keywords: ["AI call quality", "Hindi voice AI", "AI calling data", "voice agent dead air", "conversation design", "Hinglish"],
      }}
    >
      <h2 id="key-findings">Key findings</h2>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <KeyStat value="15 in 100" label="callers named a course when the agent read out four short course names. 18 in 100 just said “haan” or “theek hai”." />
        <KeyStat value="27%" label="of calls had the caller say nothing but “Hello?” at some point. It is a line check, not an answer." />
        <KeyStat value="7.0% → 4.0%" label="of calls had a repeated line, before and after we changed how the agent asks a second time." />
        <KeyStat value="1 in 15 → 1 in 2,935" label="calls had a stray half-word. One full stop, in “B.Tech”, caused it." />
        <KeyStat value="3.9% → 0.8%" label="of calls had the agent start the same reply again and again." />
        <KeyStat value="7.3% → 7.2%" label="of calls had an avoidable long silence, timed from 2,000 recordings. No real change, though our own counter said it had tripled." />
      </div>

      <h2 id="the-question">Callers say “haan” to questions they didn&apos;t follow</h2>
      <p>
        The agent in this campaign asked people which course they wanted: “BBA, BCA, Polytechnic या B.Tech?” To anyone who
        works in admissions, that is a simple question. We took a random 1,000 calls that reached it and sorted the first
        reply.
      </p>
      <Figure
        id="course-replies"
        title="First reply to “Which course: BBA, BCA, Polytechnic or B.Tech?”"
        subtitle="Share of 1,000 randomly chosen calls that reached the question"
        source="Telleo, 3–9 December 2026. Replies were sorted by an AI model from the call transcripts, and we checked a sample by hand. Expect a margin of about 3 points either way."
        table={<DataTable head={["First reply", "Share of calls"]} rows={COURSE_REPLIES.map((r) => [r.label, pc(r.value)])} />}
      >
        <BarChart
          ariaLabel="First reply to the course question"
          max={20}
          rows={COURSE_REPLIES.map((r) => ({ label: r.label, value: r.value, series: r.named ? "telleo" : "india", display: pc(r.value) }))}
        />
      </Figure>
      <p>
        “Haan” to a four-way question is not an answer. We read it as <em>I heard you, but I don&apos;t know what you
        asked</em>. About 7 in 100 were not the student at all: a parent whose son would decide, or someone with children too
        young for college.
      </p>
      <p>
        Our script then did the wrong thing. It told the agent to read the same four names again. In 45% of the calls that
        reached this question, the agent asked it at least twice. In 4%, it asked four times or more.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">What we used to say</p>
          <p lang="hi" className="mt-2 text-ink">“जी, बस course का नाम बता दीजिए — BBA, BCA, Polytechnic या B.Tech?”</p>
          <p className="mt-2 text-sm text-slate-600">The same list, read out again.</p>
        </div>
        <div className="rounded-2xl border border-brand-300 bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">What we say now</p>
          <p lang="hi" className="mt-2 text-ink">“मतलब किस चीज़ की पढ़ाई करनी है — computer की, business की, या engineering की?”</p>
          <p className="mt-2 text-sm text-slate-600">Do you want to study computers, business or engineering? Asked at most twice.</p>
        </div>
      </div>
      <p>
        We tested both scripts on 45 real caller replies. The old one read the list out again in 27 of them, the new one in 1.
        It went live on 10 December.
      </p>
      <h3 id="first-results">First results, 10 December</h3>
      <p>
        We compared the first 1,881 calls on the new script with the 2,873 calls from the day before.
      </p>
      <dl className="mt-5 divide-y divide-line rounded-2xl border border-line bg-white px-4 sm:px-5">
        {[
          ["Agent read the full list out again", "46%", "0.6%"],
          ["Caller said what they want to study, when asked more than once", "22%", "28%"],
          ["Caller said what they want to study, all calls", "26%", "28%"],
        ].map(([what, before, after]) => (
          <div key={what} className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[0.95rem] leading-snug text-ink">{what}</dt>
            <dd className="shrink-0 whitespace-nowrap text-right font-bold tabular-nums text-ink">
              <span className="font-medium text-slate-500">{before}</span> → {after}
            </dd>
          </div>
        ))}
      </dl>
      <p>
        Plain words helped the people who were lost: more of them answered the second time. Across all calls the gain is 2 points,
        which is within the margin of error. This is one day against another, so treat it as an early sign, not proof.
      </p>

      <h2 id="hello">“Hello?” is a line check, not an answer</h2>
      <p>
        In 27% of calls, the caller at some point said nothing but “Hello?”. Of those who replied to the opening line, 11% said
        only that. They want to know whether someone is there.
      </p>
      <p>
        Our agent used to handle this badly in two ways. Sometimes it played its opening line again, word for word. Sometimes,
        when it heard a voice but no clear words, it said the line had cut and asked the caller to repeat. We looked at 128
        calls where that happened right after the opening. In 40 of them, the caller&apos;s next words were “Hello?”, “What?” or
        “Go on”. They were checking the line, not answering, so they had nothing to repeat.
      </p>
      <p>
        A person would say “Yes, I&apos;m here” and ask again more simply. The agent now does the same, in shorter and different
        words.
      </p>

      <h2 id="repeats">Saying it the same way twice is the giveaway</h2>
      <p>
        People repeat themselves on the phone all the time, but rarely in identical words. When we looked into 203 calls where
        the agent had repeated a line, over half (107) were the opening line said again after a “Hello?” or “Who is this?”.
        Another 54 were the agent&apos;s own “Can you hear me?”, said twice.
      </p>
      <Figure
        id="repeats-by-day"
        title="Calls where the agent repeated a line"
        subtitle="Share of answered calls per day, December 2026"
        source={`${SOURCE} The fix went live on the evening of 4 December.`}
        table={<DataTable head={["Day", "Calls", "Repeated a line"]} rows={DAILY.map((d) => [d.day, d.calls.toLocaleString("en-IN"), pc(d.repeat)])} />}
      >
        <BeforeAfterKey />
        <BarChart ariaLabel="Share of calls with a repeated line, by day" max={10} rows={daily("repeat", 2)} />
      </Figure>
      <p>
        Repeats came back up to 5.3% on 9 December. That is still below where we started, but the problem is not solved. The
        course question was one of the repeated lines, and the new script should help with it.
      </p>

      <h2 id="stray-words">One full stop, 736 strange calls</h2>
      <p>
        Some callers heard “ठीक है। Tech?” in the middle of a conversation. The cause was small. Software that splits a reply
        into sentences saw the full stop in “B.Tech” and cut there. When the first half was blocked as a repeat, the leftover
        “Tech?” was still spoken.
      </p>
      <Figure
        id="stray-by-day"
        title="Calls with a stray half-word"
        subtitle="Share of answered calls per day, December 2026"
        source={`${SOURCE} The fix was live for all of the calls shown for 9 December.`}
        table={<DataTable head={["Day", "Calls", "Stray half-word"]} rows={DAILY.map((d) => [d.day, d.calls.toLocaleString("en-IN"), pc(d.stray)])} />}
      >
        <BeforeAfterKey />
        <BarChart ariaLabel="Share of calls with a stray half-word, by day" max={10} rows={daily("stray", 6)} />
      </Figure>
      <p>
        It affected 736 of 10,833 calls before the fix and 1 of 2,935 after it. If your agent says “M.A.”, “Dr.”, “No. 4” or “Rs.
        500”, listen to a few calls for the same thing.
      </p>

      <h2 id="goodbye">End the call once</h2>
      <p>
        Sometimes the agent wished the caller a good day, the caller politely said “haan”, and the agent took that as a new turn and
        said goodbye again. It is a small thing, and it sounds exactly like a machine. Since 10 December, a plain “haan”, “achha” or
        “okay” after the goodbye lets the call end. A real question still keeps it open. The second goodbye went from 20 of 2,873
        calls on 9 December to none of the next 1,881.
      </p>

      <h2 id="silences">The silence increase that wasn&apos;t real</h2>
      <p>
        Our automatic check said long silences had jumped, from 1.3% of calls to 4.2%, right after a release on 5–6 December. The
        first version of this page reported that as a step backwards. Then we measured the recordings themselves.
      </p>
      <p>
        We took 1,000 random calls from before the release and 1,000 from after it, and timed every stretch where nobody was
        speaking. Silences of 3.5 seconds or more that the agent could have avoided were in 7.3% of calls before and 7.2% after.
        Nothing had changed for callers. The release had changed what the counter counted: it began to record some pauses it used
        to skip.
      </p>
      <p>
        There were two lessons for us. Check an alarming number against the audio before you act on it. And 7% is still too many, so
        shorter pauses are what we are working on next.
      </p>
      <p className="text-sm">
        <strong>Correction, 10 December 2026:</strong> an earlier version said long silences had got worse. The recordings show they
        had not.
      </p>

      <h2 id="before-after">Before and after</h2>
      <DataTable
        head={["What went wrong", "Before", "After", "Calls compared"]}
        rows={[
          ["Agent repeated a line", "7.0%", "4.0%", "3,469 and 10,248"],
          ["Agent kept restarting the same reply", "3.9%", "0.8%", "3,469 and 10,248"],
          ["Stray half-word", "6.8%", "0.03%", "10,833 and 2,935"],
          ["Second goodbye after a plain “haan”", "0.7%", "0%", "2,873 and 1,881"],
          ["Avoidable long silence (3.5 seconds or more)", "7.3%", "7.2%", "1,000 and 1,000 recordings"],
        ]}
      />

      <h2 id="checklist">Seven checks for any AI calling setup</h2>
      <ul>
        <li><strong>Count the “haan”s.</strong> If many callers say only yes to a question with options, the question is the problem.</li>
        <li><strong>Read your options to someone outside your industry.</strong> If they hesitate, use plain words.</li>
        <li><strong>Set a limit.</strong> Ask for the same thing twice at most, then move on or hand over to a person.</li>
        <li><strong>Ask differently the second time.</strong> Search your transcripts for identical sentences within one call.</li>
        <li><strong>Treat “Hello?” as a line check.</strong> Confirm you are there, then ask again in fewer words.</li>
        <li><strong>Listen for abbreviations.</strong> Full stops inside names can break a sentence in two.</li>
        <li><strong>Check your counter against the audio.</strong> When a number jumps after a release, time a sample of recordings before you believe it.</li>
      </ul>
      <p>
        Our guide on <Link href="/blog/measure-ai-call-quality/">measuring AI call quality</Link> covers the metrics and a weekly
        listening routine. Every Telleo call gets an automatic{" "}
        <Link href="/call-quality-monitoring/">green, amber or red health check</Link>, which is where most of these numbers come from.
      </p>

      <h2 id="method">Method and limits</h2>
      <ul>
        <li><strong>Calls.</strong> {CALLS_ALL} AI calls between 3 and 9 December 2026 (India time) that were answered and where the person spoke. {CALLS_CAMPAIGN} came from one Hindi admissions campaign. Unless we say otherwise, the percentages are for that campaign, so one agent is compared with itself.</li>
        <li><strong>Before and after.</strong> Repeated lines and restarted replies are split at the evening of 4 December. Stray half-words are split at 9 December, when that fix went live.</li>
        <li><strong>Repeated lines and restarted replies</strong> are counted automatically on every call. Stray half-words and bare “Hello?”s were counted from transcripts.</li>
        <li><strong>Silences</strong> were timed from 2,000 recordings of calls lasting 20 seconds to 3 minutes: 1,000 from 3–4 December and 1,000 from 7–9 December. We count pauses of 3.5 seconds or more that end when the agent speaks. We leave out the 8-second wait the agent gives a silent caller before asking if they are there. The margin is about 2 points either way.</li>
        <li><strong>Smaller samples.</strong> The 203 and 128 call counts come from shorter windows within or just before this period. The 1,695 recovered replies cover all campaigns.</li>
        <li><strong>First results, 10 December.</strong> “All calls” means calls where the agent read out the four course names. An AI model judged from the transcript whether the caller said what they want to study: 336 of 1,299 with the old script and 232 of 831 with the new one. For those asked more than once, 141 of 647 and 130 of 467. The margin is about 4 points for all calls and 5 points for those asked more than once.</li>
        <li><strong>Limits.</strong> This was not a controlled experiment. We released several changes in one week, so a change in a number can have more than one cause. Speech recognition makes mistakes, especially with dialect and background noise. One campaign in one region does not represent every caller in India.</li>
      </ul>
      <p>
        The data is free to reuse under <a href="https://creativecommons.org/licenses/by/4.0/" rel="license noopener">CC BY 4.0</a> with
        a link to this page. <a href={QUALITY_CSV} download>Download the CSV</a>.
      </p>
    </ResearchShell>
  );
}
