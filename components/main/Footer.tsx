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
    <footer
      style={{
        width: '100%',
        padding: '20px 0',
        color: '#333',              
        textAlign: 'center',
        marginTop: '50px', 
      }}
    >
      <p style={{ margin: 0, fontSize: '0.9rem'}}>
        &copy; {currentYear} AI Store. All rights reserved.
      </p>
      <p style={{ margin: '5px 0 0 0', fontSize: '0.8rem', color: '#666' }}>
        Making searching AI Tools easier.
      </p>
    </footer>
  );
};

export default Footer;