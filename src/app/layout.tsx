import type { Metadata, Viewport } from "next";
import { Inter, Lora } from "next/font/google";

import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const description =
  "Tiny Pages is a calm, private micro journal for Android. Write one line a day, tap how it felt, and watch your year fill up. No account, no ads, no tracking.";

export const metadata: Metadata = {
  metadataBase: new URL("https://tinypagesonline.vercel.app"),
  title: "Tiny Pages: one line a day, a private micro journal",
  description,
  openGraph: {
    title: "Tiny Pages: one line a day",
    description,
    type: "website",
    url: "/",
    siteName: "Tiny Pages",
  },
  twitter: { card: "summary_large_image", title: "Tiny Pages: one line a day", description },
  // Proves to Google Search Console that this site is ours. Keep it: removing
  // it can undo the verification.
  verification: { google: "WXUg1eysAJkntjeqaL4KZsgOIPD4pEBNjw86dq-MTfo" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F0E4" },
    { media: "(prefers-color-scheme: dark)", color: "#1E1A17" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${lora.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
