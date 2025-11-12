import type { Metadata } from 'next'
import {Inter} from 'next/font/google'
import './globals.css'
import Navbar from '../components/main/Navbar';

const inter = Inter({ subsets: ["latin"] });
// import AuroraBackground from '../components/AuroraBackground';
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
    // <html lang="en">
    //   <body className="bg-gray-900"> {/* Set a fallback background color */}
    //     <div className="min-h-screen w-full relative">
    //       <AuroraBackground /> {/* The animated background */}
    //       <main className="relative z-10">{children}</main> {/* Your content on top */}
    //     </div>
    //   </body>
    // </html>

    <html>
     <body
        className={`${inter.className} bg-[#030014] overflow-y-scroll overflow-x-hidden`}>
          <Navbar/>
          {children}
      </body>
    </html>
  );
}