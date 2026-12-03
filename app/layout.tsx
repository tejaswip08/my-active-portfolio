import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb" });

export const metadata: Metadata = {
  metadataBase: new URL("https://tejaswiportfolioweb.vercel.app"),
  title: "Tejaswi P — Frontend Engineer",
  description:
    "Portfolio of Tejaswi P, a Bengaluru-based frontend engineer building with React, Next.js, Vue and React Native. Creator of CodeBridge, shortlisted at RevenueCat Shipaton 2026.",
  icons: { icon: "/portfolio-icon.png" },
  openGraph: {
    title: "Tejaswi P — Frontend Engineer",
    description: "React · Next.js · Vue · React Native. Hackathon builder.",
    images: ["/hero.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${mono.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
