import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '../components/main/Navbar';

import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'AI Toolkit Hub - Find the Right AI Tool in Seconds',
  description: 'Discover, compare, and get AI-powered recommendations for the best AI tools. Trusted by 10,000+ students and professionals.',
  keywords: 'AI tools, artificial intelligence, productivity, comparison, recommendations',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (


    <html>
      <body
        className={`${inter.className} bg-[#030014] overflow-y-scroll overflow-x-hidden`}>
        <Navbar />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}