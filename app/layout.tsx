import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { personal } from "@/data/personal";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: personal.seo.title,
    template: `%s — ${personal.name}`,
  },
  description: personal.seo.description,
  applicationName: personal.name,
  authors: [{ name: personal.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: personal.seo.title,
    description: personal.seo.description,
    url: siteUrl,
    siteName: personal.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: personal.seo.title,
    description: personal.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-background font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
