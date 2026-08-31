import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kyle Hustek | Senior Product Manager",
  description:
    "Senior Product Manager with deep advertising and media experience, building products that simplify complex workflows and improve how teams work.",
  openGraph: {
    title: "Kyle Hustek | Senior Product Manager",
    description:
      "Senior Product Manager with deep advertising and media experience, building products that simplify complex workflows and improve how teams work.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kyle Hustek | Senior Product Manager",
    description:
      "Senior Product Manager with deep advertising and media experience, building products that simplify complex workflows and improve how teams work.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
