import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer">
    <div className="relative flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
      <p>© 2026 Tradeye. All rights reserved.</p>
      <nav className="flex flex-wrap justify-center gap-5 text-xs text-slate-500">
        <Link to="/privacy-policy" className="hover:text-blue-600">
          Privacy Policy
        </Link>
        <Link to="/terms-and-conditions" className="hover:text-blue-600">
          Terms & Conditions
        </Link>
        <Link to="/refund-policy" className="hover:text-blue-600">
          Refund Policy
        </Link>
      </nav>
      <a
        href="https://sitepatent.com/?utm_source=tradeye.in&utm_medium=badge"
        target="_blank"
        rel="nofollow noopener noreferrer"
        className="opacity-80 hover:opacity-100 sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2"
      >
        <img
          src="https://sitepatent.com/api/badge?style=dark"
          alt="Submitted to SitePatent"
          style={{ height: 34, width: 'auto' }}
          loading="lazy"
        />
      </a>
    </div>
  </footer>
);

export default Footer;