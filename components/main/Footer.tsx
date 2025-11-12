// components/Footer.tsx (or simply Footer.tsx if placing in a components directory)

import { Bold } from 'lucide-react';
import React from 'react';

/**
 * A basic footer component for a Next.js application.
 * It displays the current year and a simple copyright notice.
 *
 * @returns {JSX.Element} The Footer component.
 */
const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-12 text-center mt-20 border-t border-gray-800/50 bg-gradient-to-b from-transparent to-gray-900/50">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-gray-400 text-sm font-medium mb-2">
          &copy; {currentYear} <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-bold">AI Store</span>. All rights reserved.
        </p>
        <p className="text-gray-500 text-xs font-light tracking-wide">
          Making searching AI Tools easier.
        </p>
      </div>
    </footer>
  );
};

export default Footer;