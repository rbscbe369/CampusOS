import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { LayoutDashboard, Wallet, Sparkles, Fingerprint } from "lucide-react";
import { GlobalFetchMock } from "@/components/GlobalFetchMock";
import { Navigation } from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CampusOS | Student Portal",
  description: "Your digital campus.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-slate-50 text-slate-900 flex h-screen overflow-hidden`}>
        <GlobalFetchMock />
        
        <Navigation>
          {children}
        </Navigation>
      </body>
    </html>
  );
}
