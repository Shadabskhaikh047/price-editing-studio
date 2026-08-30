import type { Metadata } from "next";
import { Inter, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prince Editing Studio — Delhi's Premier Video Editing Service",
  description:
    "Professional cinematic video editing for creators and brands based in Delhi. Reels, YouTube, corporate films, weddings, colour grading, and motion graphics.",
  openGraph: {
    title: "Prince Editing Studio — Delhi's Premier Video Editing Service",
    description:
      "Cinematic quality video editing for creators and brands. Based in Delhi, serving clients worldwide.",
    siteName: "Prince Editing Studio",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prince Editing Studio",
    description:
      "Professional cinematic video editing for creators and brands based in Delhi.",
  },
  keywords: [
    "video editing",
    "Delhi",
    "cinematic",
    "colour grading",
    "reels editing",
    "YouTube editor",
    "wedding video editor",
    "corporate films",
    "motion graphics",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="overflow-x-hidden antialiased">{children}</body>
    </html>
  );
}
