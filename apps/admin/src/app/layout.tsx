import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { AuthButton } from "@/components/AuthButton";
import { GlobalHeader } from "@/components/GlobalHeader";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "CampusOS Admin",
  description: "Enterprise Campus Operating System",
};

import { GlobalFetchMock } from "@/components/GlobalFetchMock";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)} suppressHydrationWarning>
      <body className="bg-slate-50 min-h-screen">
        <GlobalFetchMock />
        <GlobalHeader />
        <main>
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}
