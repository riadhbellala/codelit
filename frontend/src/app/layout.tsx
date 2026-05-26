import type { Metadata } from "next";
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Codelit",
  description: "Understand any codebase, instantly",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(GeistSans.variable, GeistMono.variable, "font-sans")}>
      <body className="antialiased bg-[#0A0A0F] text-[#FFFFFF]">
        {children}
      </body>
    </html>
  );
}
