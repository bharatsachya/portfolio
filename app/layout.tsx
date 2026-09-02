import type { Metadata, Viewport } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

const faviconSvg =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23f2f2f3'/><rect x='6' y='6' width='88' height='88' fill='none' stroke='%235980a6' stroke-width='3'/><text x='50' y='66' font-size='44' font-family='Quicksand, Verdana, sans-serif' font-weight='700' text-anchor='middle' fill='%232e4358'>LG</text></svg>";

export const metadata: Metadata = {
  title: "Lovanshu Garg — Agentic AI Engineer",
  description:
    "Agentic AI engineer, backend developer, RAG plumber. Multi-agent systems, retrieval pipelines, and the production backends that keep them honest.",
  icons: { icon: faviconSvg },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f2f2f3",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={quicksand.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
