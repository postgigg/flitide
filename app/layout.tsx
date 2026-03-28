import type { Metadata } from "next";
import { Newsreader, DM_Mono, Fraunces, Nunito_Sans, IBM_Plex_Mono } from "next/font/google";
import "@/styles/globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
  weight: ["400", "500"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["700", "800", "900"],
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
  weight: ["300", "400", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "FliTide — Would you buy it again?",
  description:
    "FliTide captures long-term customer satisfaction by asking one question: Would you buy this again?",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${dmMono.variable} ${fraunces.variable} ${nunitoSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen" style={{ background: "#FAF8F4", color: "#1a1714" }}>
        {children}
      </body>
    </html>
  );
}
