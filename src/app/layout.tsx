import type { Metadata } from "next";
import { DM_Sans, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Job Hunt Sidekick | AI-Powered Resume Analyzer",
  description:
    "Upload your resume and get AI-powered insights to land your dream job faster.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full", "antialiased", dmSans.variable, "font-sans", geist.variable)}>
      <body className="min-h-full flex flex-col font-sans bg-gray-50">
        {children}
      </body>
    </html>
  );
}
