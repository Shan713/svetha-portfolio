import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Jost, IBM_Plex_Mono, VT323, Reenie_Beanie } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Nav } from "@/components/Nav";
import { FilmTransition } from "@/components/providers/FilmTransition";
import { site } from "@/content/site";

// F1.8 by Sora Sagano (dot colon), SIL Open Font License 1.1 — see ./fonts/OFL.txt
const f18 = localFont({ src: "./fonts/F1.8-Regular.otf", variable: "--font-f18", weight: "400", display: "swap" });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });
const vt323 = VT323({ variable: "--font-vt323", subsets: ["latin"], weight: "400" });
const reenie = Reenie_Beanie({ variable: "--font-reenie", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: { default: `${site.name} — ${site.designer}, ${site.role}`, template: `%s — ${site.name}` },
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#f6f3ee" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${f18.variable} ${jost.variable} ${plexMono.variable} ${vt323.variable} ${reenie.variable}`}>
      <body>
        <a href="#main" className="osd sr-only z-[80] bg-pearl px-3 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <SmoothScroll>
          <FilmTransition>
            <Nav />
            {children}
          </FilmTransition>
        </SmoothScroll>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
