import Link from "next/link";

export const dynamic = "force-dynamic";

const readingLine: Array<{ n: string; title: string; body: string; kind: "det" | "nondet" }> = [
  { n: "01", title: "Request a quote", body: "Peril, location, a structured threshold, a coverage window, and how much payout you want, written straight to a quote record. No GEN moves yet.", kind: "det" },
  { n: "02", title: "Climatology round", body: "GenLayer validators independently fetch years of historical weather for the exact coordinates and window, and price how likely your condition is into a risk band.", kind: "nondet" },
  { n: "03", title: "Premium derived, not chosen", body: "LOW, MODERATE, or HIGH sets a fixed multiplier. The contract computes the exact premium your requested payout requires; you never pick a number yourself.", kind: "det" },
  { n: "04", title: "Premium → Cistern", body: "Buying the quote pays that exact premium. It leaves the holder's wallet and joins the shared pool. Arithmetic, not opinion.", kind: "det" },
  { n: "05", title: "Station gauge read", body: "Once coverage ends, validators independently fetch weather-station data for the exact coordinates and window.", kind: "nondet" },
  { n: "06", title: "Sky read", body: "A second, independent fetch, satellite or precipitation summary for the same location and dates.", kind: "nondet" },
  { n: "07", title: "Ground read", body: "A third fetch, local news and community reports that corroborate or contradict the instruments.", kind: "nondet" },
  { n: "08", title: "Consensus measurement", body: "gl.eq_principle.prompt_comparative normalizes both providers and reconciles disagreement into one canonical numeric value, or records insufficient evidence.", kind: "nondet" },
  { n: "09", title: "Exact trigger settlement", body: "The contract compares that value with the numeric threshold stored at purchase. A met trigger pays; insufficient evidence reopens for retry.", kind: "det" },
];

const whyHard: Array<[string, string]> = [
  ["One station isn't the field", "The nearest weather station can sit miles from the actual farm, close enough to look official, far enough to be wrong."],
  ["Sky and ground don't always agree", "Satellite precipitation estimates and station gauges routinely diverge on exactly the storms worth paying for."],
  ["The payer grading its own claim", "An insurer scoring its own payout has no structural reason to find in the holder's favor."],
  ["A free-text trigger prices nothing", "\"Any measurable rainfall\" is easy to write and easy to trigger. Without a structured condition and a priced likelihood, a loose trigger just drains everyone else's premiums."],
  ["Self-reports can be staged", "Photos and receipts submitted by the claimant alone are evidence of nothing but the claimant's story."],
  ["Nobody has weeks to wait", "A human adjuster driving out to inspect a field is a two-week decision for a payout that was due before harvest."],
];

const howItWorks: Array<[string, string]> = [
  ["Request a quote", "Any wallet can ask for a price on a peril, a location, a structured threshold, and a payout amount. GenLayer prices it before anyone pays anything."],
  ["Buy at the priced premium", "The quote comes back with a risk band and an exact required premium. Paying it is the only way to open a ticket, at the exact terms already quoted."],
  ["The clock runs, untouched", "Coverage sits ACTIVE. The deterministic gate that unlocks a reading simply hasn't opened yet, nothing to trust in the meantime."],
  ["Anyone pulls the reading", "Once the window closes, check_claim is permissionless. A keeper, a neighbor, or the holder themselves can call it."],
  ["Validators log what they found", "Consensus reconciles normalized readings into a canonical measurement; deterministic contract arithmetic then evaluates the stored trigger."],
  ["Static reopens, it doesn't close", "Conflicting or thin evidence logs as static. The ticket stays claimable; a cooldown, not a denial, stands between it and a retry."],
];

export default function Home() {
  return (
    <div>
      <section className="sc-hero px-5">
        <div className="sc-hero-inner mx-auto flex max-w-7xl items-end pb-12 pt-20">
          <div className="max-w-3xl">
            <span className="sc-tag">Parametric weather cover, priced before you buy</span>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-none md:text-7xl">
              Weather risk, settled by signal.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[hsl(var(--muted-foreground))] md:text-lg">
              Season Cover prices weather risk from historical evidence before you buy, then lets GenLayer validators
              pull independent readings when coverage ends. No adjuster, no private feed, no guesswork dressed up as
              certainty.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/policies/new" className="sc-btn-primary px-5 py-3">
            Request a Quote
          </Link>
          <Link href="/policies" className="sc-btn-ghost px-5 py-3">
            Read the Ledger
          </Link>
          <Link href="/dashboard" className="sc-btn-ghost px-5 py-3">
            My Tickets
          </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="sc-tag">The reading line</span>
          <h2 className="mt-3 text-3xl font-semibold leading-tight">What actually happens between a quote and a payout</h2>
          <p className="mt-4 text-sm leading-7 text-[hsl(var(--muted-foreground))]">
            Deterministic contract steps and consensus evidence rounds are separated, priced, and logged.
          </p>
        </div>
        <div className="sc-process-grid">
          {readingLine.map((step) => (
            <div key={step.n} className="sc-gauge" data-tick={step.kind === "nondet" ? "CONSENSUS" : "DETERMINISTIC"}>
                <div className="flex items-baseline gap-2">
                  <span className="sc-tag">{step.n}</span>
                  <h3 className="text-sm font-semibold">{step.title}</h3>
                </div>
                <p className="mt-1.5 text-sm leading-6 text-[hsl(var(--muted-foreground))]">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <span className="sc-tag">Why weather claims are hard to trust</span>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold">A single feed was never going to settle this fairly</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {whyHard.map(([title, body]) => (
            <div className="sc-station p-5" key={title}>
              <h3 className="text-sm font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[360px_1fr]">
        <div>
          <span className="sc-tag">How Season Cover works</span>
          <h2 className="mt-3 text-3xl font-semibold">Clean steps, hard records</h2>
          <div className="mt-8">
            <Link href="/how-it-works" className="text-sm underline-offset-4 hover:underline">
              Read the full station manual
            </Link>
          </div>
        </div>
        <ol className="sc-clean-list">
          {howItWorks.map(([title, body], i) => (
            <li className="sc-log-entry" key={title}>
              <div className="flex items-baseline gap-2">
                <span className="sc-tag">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-base font-semibold">{title}</h3>
              </div>
              <p className="mt-1.5 max-w-lg text-sm leading-6 text-[hsl(var(--muted-foreground))]">{body}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
