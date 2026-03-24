import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tamer Alaa | Agentic AI Book Author & Transformation Leader",
  description: "Portfolio of Tamer Alaa - Agentic AI Book Author, Director Technical Pre-Sales at Nokia. 25+ years of experience in telecommunications, AI/ML, 6G, and digital transformation. Author of 'The Rise of AI Agents: Transforming Work and Society'.",
  keywords: ["Tamer Alaa", "Agentic AI", "AI", "Machine Learning", "6G", "5G", "Telecommunications", "Nokia", "Digital Transformation", "RAG", "LLM", "Portfolio"],
  authors: [{ name: "Tamer Alaa" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Tamer Alaa | Agentic AI Book Author & Transformation Leader",
    description: "25+ years of experience in telecommunications, AI/ML, 6G, and digital transformation. Author of 'The Rise of AI Agents'.",
    url: "https://tamer-alaa.com",
    siteName: "Tamer Alaa Portfolio",
    type: "website",
    images: [
      {
        url: "/profile.png",
        width: 1200,
        height: 630,
        alt: "Tamer Alaa - Agentic AI Book Author",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tamer Alaa | Agentic AI Book Author",
    description: "25+ years of experience in telecommunications, AI/ML, 6G, and digital transformation.",
    images: ["/profile.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
