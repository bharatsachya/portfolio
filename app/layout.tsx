import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import { Navigation } from "@/components/Navigation";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lovanshu Garg — AI/ML Engineer",
  description:
    "AI/ML Engineer at ByteBell building agentic systems and backend infrastructure.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF6EF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body>
        <Navigation />
        <div className="shell">
          <main className="main-content">{children}</main>
        </div>
      </body>
    </html>
  );
}
