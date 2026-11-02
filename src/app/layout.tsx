import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Devansh Mayatra | Machine Learning & Software Engineering",
    template: "%s | Devansh Mayatra",
  },
  description:
    "Applied Machine Learning graduate student at the University of Maryland. Explore Devansh Mayatra’s work in deep learning, computer vision, retrieval systems, and software engineering.",
  authors: [{ name: "Devansh Mayatra" }],
  openGraph: {
    title: "Devansh Mayatra | Machine Learning & Software Engineering",
    description:
      "Explore the experiments, models, and software behind my work.",
    siteName: "Devansh Mayatra",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Devansh Mayatra | Machine Learning & Software Engineering",
    description:
      "Deep learning, computer vision, retrieval systems, and software engineering.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${ibmPlexMono.variable}`}>
        {children}
      </body>
    </html>
  );
}