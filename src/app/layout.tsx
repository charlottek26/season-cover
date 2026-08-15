import type { Metadata } from "next";
import { SUSE, SUSE_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { AppShell } from "@/components/app-shell";

const suseSans = SUSE({ variable: "--font-suse-sans", subsets: ["latin"] });
const suseMono = SUSE_Mono({ variable: "--font-suse-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Season Cover",
  description: "Parametric weather cover for small farms and outdoor businesses, settled by GenLayer consensus.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          // Runs before paint so a saved "light" preference never flashes dark first.
          // Season Cover's default (no saved preference) is dark, set directly in globals.css.
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("season-cover.theme");if(t==="light")document.documentElement.setAttribute("data-theme","light");}catch(e){}`,
          }}
        />
      </head>
      <body className={`${suseSans.variable} ${suseMono.variable} antialiased`}>
        <a href="#main" className="sc-skip-link">Skip to content</a>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
