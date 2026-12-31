import type { Metadata, Viewport } from "next";
import { Rye, Poppins } from "next/font/google";
import "./globals.css";

const rye = Rye({
  weight: "400",
  variable: "--font-rye",
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  subsets: ["latin"],
});

// Vercel supplies the production domain at build time, so link previews keep
// working if the domain changes.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://questrionyx.vercel.app";

const siteName = "Wild South Raiders";
const title = "Wild South Raiders — South India's Tamil Podcast";
const description =
  "A deep dive into politics, history, pop culture, and cinematic lore. Recorded weekly in Tamil.";

// The preview image comes from opengraph-image.jpg and twitter-image.jpg in this folder.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title,
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#C91A1A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${rye.variable} ${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#0D0D0D] text-[#E7D2AE]">{children}</body>
    </html>
  );
}

