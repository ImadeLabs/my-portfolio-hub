import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Professional Metadata for Verified City Consult
 * This updates the browser tab title and SEO description
 */
export const metadata: Metadata = {
  title: "Property Portal | Verified City Consult",
  description: "One secure link to all property listings and investment opportunities in Abuja. Professional due diligence and representation by Engr. Cornelius.",
  openGraph: {
    title: "Property Portal | Verified City Consult",
    description: "Verified Abuja property listings and investment opportunities.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FDFDFD] selection:bg-emerald-100 selection:text-emerald-900">
        {children}
      </body>
    </html>
  );
}