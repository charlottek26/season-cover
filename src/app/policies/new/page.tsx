import { RequestQuoteThenBuy } from "@/components/write-actions";

export default function NewPolicyPage() {
  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[0.75fr_1.25fr]">
      <section className="pt-2">
        <span className="sc-tag">Open a ticket</span>
        <h1 className="mt-3 text-4xl font-semibold leading-tight">Request a quote, then write it into the log</h1>
        <p className="mt-5 text-sm leading-7 text-[hsl(var(--muted-foreground))]">
          First, GenLayer consensus prices how likely your condition is at this location and window. Only after the
          risk band is set can you buy cover for the exact premium the band requires.
        </p>
        <div className="mt-8 grid gap-3 text-sm">
          {["Structured threshold", "Consensus risk band", "Exact premium", "Future evidence read"].map((item) => (
            <div key={item} className="sc-gauge">
              <span className="sc-mono">{item}</span>
            </div>
          ))}
        </div>
      </section>
      <section>
        <RequestQuoteThenBuy />
      </section>
    </main>
  );
}
