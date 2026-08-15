import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { WalletPanel } from "./wallet-panel";
import { ThemeToggle } from "./theme-toggle";
import { CONTRACT_ADDRESS, explorerAddressUrl } from "@/lib/genlayer/config";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen sc-app">
      <header className="sticky top-0 z-30 border-b border-[hsl(var(--border))] bg-[hsl(var(--background)/0.78)] backdrop-blur-xl">
        <div className="sc-header-inner mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <Link href="/" className="flex items-center gap-3">
            <span className="sc-brand-mark">
              <ShieldCheck size={18} aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-semibold">Season Cover</span>
              <span className="sc-tag block">Parametric risk console</span>
            </span>
          </Link>
          <nav className="sc-nav flex items-center gap-2" aria-label="Primary">
            <Link className="sc-btn-ghost px-4 py-2 text-sm" href="/policies">
              The Ledger
            </Link>
            <Link className="sc-btn-primary px-4 py-2 text-sm" href="/policies/new">
              Request a Quote
            </Link>
            <Link className="sc-btn-ghost px-4 py-2 text-sm" href="/dashboard">
              Your Tickets
            </Link>
            <ThemeToggle />
            <WalletPanel />
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="mx-auto max-w-7xl px-5 py-10 text-sm text-[hsl(var(--muted-foreground))]">
        <p>
          Season Cover is a GenLayer Intelligent Contract. The deployed contract is the sole source of truth for every
          quote, ticket, stake, reading, and payout, this site only reads and writes to it.
        </p>
        {CONTRACT_ADDRESS ? (
          <a
            className="mt-3 inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
            href={explorerAddressUrl(CONTRACT_ADDRESS)}
            target="_blank"
            rel="noreferrer"
          >
            View contract on the StudioNet explorer
            <ExternalLink size={13} aria-hidden />
          </a>
        ) : null}
      </footer>
    </div>
  );
}
