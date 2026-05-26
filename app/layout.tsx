import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ThemeScript } from "@/components/theme-script";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aitools.example.com"),
  title: {
    default: "Future Tools — AI Tool Database",
    template: "%s • Future Tools",
  },
  description:
    "Browse 4,000+ AI tools across 29 categories. Search, filter, and discover the best AI tools curated for builders, marketers, and creators.",
  openGraph: {
    title: "Future Tools — The Pulse of AI",
    description:
      "Curated AI news, tools, and Matt's picks. Stay ahead of the AI curve.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Future Tools — The Pulse of AI",
    description: "Curated AI news, tools, and Matt's picks.",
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
      className={`${jakarta.variable} ${syne.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
