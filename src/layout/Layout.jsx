import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

function Layout() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="app-shell">
      <header className="app-header glass">
        <div className="brand">
          <div className="logo">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="32" height="32" rx="8" fill="url(#aiGradient)"/>
              <text x="16" y="22" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif">AI</text>
              <defs>
                <linearGradient id="aiGradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3b82f6"/>
                  <stop offset="0.5" stopColor="#8b5cf6"/>
                  <stop offset="1" stopColor="#ec4899"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-name">AI Business Operations Co‑Pilot</span>
          </div>
        </div>
        <nav className="top-nav">
          <Link className={isActive('/') ? 'active' : ''} to="/">Home</Link>
          <Link className={isActive('/dashboard') ? 'active' : ''} to="/dashboard">Dashboard</Link>
          <Link className={isActive('/features') ? 'active' : ''} to="/features">Features</Link>
          <Link className={isActive('/about') ? 'active' : ''} to="/about">About Us</Link>
          <Link className={isActive('/team') ? 'active' : ''} to="/team">Team</Link>
        </nav>
      </header>

      <div className="app-body">
        <main className="app-content">
          <Outlet />
        </main>
      </div>

      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-container">
            <div className="footer-grid">
              <div className="footer-col">
                <h4>Product</h4>
                <Link to="/features">Features</Link>
                <Link to="/dashboard">Dashboard</Link>
                <a href="#pricing">Pricing</a>
                <a href="#enterprise">Enterprise</a>
              </div>
              <div className="footer-col">
                <h4>Company</h4>
                <Link to="/about">About</Link>
                <Link to="/team">Team</Link>
                <a href="#careers">Careers</a>
                <a href="#contact">Contact</a>
              </div>
              <div className="footer-col">
                <h4>Resources</h4>
                <a href="#docs">Docs</a>
                <a href="#blog">Blog</a>
                <a href="#changelog">Changelog</a>
                <a href="#community">Community</a>
              </div>
              <div className="footer-col">
                <h4>Stay up to date</h4>
                <p className="muted">Get product updates and tips.</p>
                <form className="newsletter" onSubmit={(e) => e.preventDefault()}>
                  <input type="email" placeholder="you@company.com" aria-label="Email" />
                  <button className="btn primary" type="submit">Subscribe</button>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-container">
            <div className="copy">© {new Date().getFullYear()} AI Business Operations Co‑Pilot</div>
            <div className="links">
              <a href="#privacy">Privacy</a>
              <span className="dot">•</span>
              <a href="#terms">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;


