import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { siteUrl } from "@/lib/env";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});

const accentInitScript = `(function(){try{var a=localStorage.getItem("portfolio-accent");if(a==="amber"||a==="violet"||a==="emerald"||a==="sky"){document.documentElement.dataset.accent=a;}else{document.documentElement.dataset.accent="amber";}}catch(e){document.documentElement.dataset.accent="amber";}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ayesh Madhuranga | Software Engineer & Full Stack Developer",
    template: "%s | Ayesh Madhuranga",
  },
  description:
    "Portfolio of Ayesh Madhuranga, a Software Engineer and Full Stack Developer specializing in Next.js, React, Node.js, Python, and AWS Cloud.",
  keywords: [
    "Ayesh Madhuranga",
    "Software Engineer",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Python Developer",
    "AWS Cloud",
    "DevAyesh",
  ],
  authors: [{ name: "Ayesh Madhuranga", url: siteUrl }],
  creator: "Ayesh Madhuranga",
  publisher: "Ayesh Madhuranga",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ayesh Madhuranga | Software Engineer & Full Stack Developer",
    description:
      "Portfolio of Ayesh Madhuranga, a Software Engineer and Full Stack Developer specializing in Next.js, React, Node.js, Python, and AWS Cloud.",
    url: siteUrl,
    siteName: "Ayesh Madhuranga",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ayesh Madhuranga — Software Engineer Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayesh Madhuranga | Software Engineer & Full Stack Developer",
    description:
      "Software Engineer & Full Stack Developer specializing in Next.js, React, Node.js, Python, and AWS Cloud.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "OYnMayYvH9TQeRR3kaAq88xDgGIjE0x70Q22gLCab6s",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-accent="amber"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: accentInitScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground"
        >
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
