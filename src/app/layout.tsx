import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Navigation } from "@/components/ui/Navigation";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import GlobalCanvas from "@/components/3d/GlobalCanvas";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { metadata as siteMetadata } from "@/config/site";

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-[var(--primary)] selection:text-white`}
      >
        <SmoothScroll>
          <Navigation />
          {children}
          {/* Global Canvas can be placed here if we want a truly persistent 3D world */}
          <div className="fixed inset-0 z-[-1] pointer-events-none">
            {/* <GlobalCanvas /> */}
            {/* Commented out for now, we can enable if we want global 3D */}
          </div>
          <ScrollToTop />
        </SmoothScroll>
      </body>
    </html>
  );
}
