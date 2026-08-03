import React, { useState, useEffect } from 'react';
import { Phone, Sparkles, Menu, X, Landmark, Compass, User } from 'lucide-react';

export default function Navbar({ activeView, setView }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (viewName) => {
    setView(viewName);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} style={{ padding: '0 4%' }}>
      {/* Brand logo (Mandap style landmark) */}
      <div className="logo-container" onClick={() => handleNavClick('home')}>
        <Landmark className="logo-icon" size={28} color="#c59b27" strokeWidth={1.5} />
        <span className="logo-text" style={{ fontSize: '1.6rem', fontWeight: 700 }}>
          Venue<span className="logo-text-highlight" style={{ marginLeft: '1px' }}>Verse</span>
        </span>
      </div>

      {/* Center Nav links */}
      <ul className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        <li 
          className={`nav-item ${activeView === 'home' ? 'active' : ''}`}
          onClick={() => handleNavClick('home')}
        >
          Home
        </li>
        <li 
          className={`nav-item ${activeView === 'listing' ? 'active' : ''}`}
          onClick={() => handleNavClick('listing')}
        >
          Discover
        </li>
        <li 
          className={`nav-item ${activeView === 'details' ? 'active' : ''}`}
          onClick={() => handleNavClick('details')}
        >
          Royal Preview
        </li>
        <li 
          className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`}
          onClick={() => handleNavClick('dashboard')}
        >
          Partner Portal
        </li>
      </ul>

      {/* Right side controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }} className="nav-right-container">
        
        {/* Concierge Phone Pill */}
        <div 
          className="phone-pill"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '8px 16px',
            borderRadius: '30px',
            fontSize: '0.8rem',
            color: '#eaeaea',
            fontFamily: 'var(--font-sans)',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'var(--transition-fast)'
          }}
          onClick={() => alert("Sir, dialing direct luxury concierge desk: +91 9100 555 888")}
        >
          <Phone size={13} color="var(--accent-gold)" />
          <span>+91 9100 555 888</span>
        </div>

        {/* Golden Gradient Pill button */}
        <button 
          className="btn-gold"
          onClick={() => handleNavClick('listing')}
          style={{ 
            fontSize: '0.75rem', 
            fontWeight: 700,
            padding: '9px 18px', 
            borderRadius: '30px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <Sparkles size={12} fill="#0a0907" />
          Book Venue
        </button>

        {/* Profile Circle Avatar */}
        <div 
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#d0c8bd',
            cursor: 'pointer',
            transition: 'var(--transition-fast)'
          }}
          className="profile-avatar"
          onClick={() => handleNavClick('dashboard')}
        >
          <User size={16} />
        </div>
        
        {/* Mobile Hamburger toggle */}
        <button 
          style={{
            background: 'transparent',
            border: 'none',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'none'
          }}
          className="mobile-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div 
          style={{
            position: 'fixed',
            top: '80px',
            left: 0,
            right: 0,
            background: '#0a0907',
            borderBottom: '1px solid var(--accent-gold-light)',
            boxShadow: 'var(--shadow-lg)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            zIndex: 999
          }}
        >
          <div 
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, cursor: 'pointer', color: activeView === 'home' ? 'var(--accent-gold)' : '#fff' }}
            onClick={() => handleNavClick('home')}
          >
            Home
          </div>
          <div 
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, cursor: 'pointer', color: activeView === 'listing' ? 'var(--accent-gold)' : '#fff' }}
            onClick={() => handleNavClick('listing')}
          >
            Discover Venues
          </div>
          <div 
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, cursor: 'pointer', color: activeView === 'details' ? 'var(--accent-gold)' : '#fff' }}
            onClick={() => handleNavClick('details')}
          >
            Royal Gallery & Details
          </div>
          <div 
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, cursor: 'pointer', color: activeView === 'dashboard' ? 'var(--accent-gold)' : '#fff' }}
            onClick={() => handleNavClick('dashboard')}
          >
            Partner Dashboard
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-gold)' }}>
            <Phone size={14} /> +91 9100 555 888
          </div>
        </div>
      )}

      {/* Basic Responsive Styling injected for mobile hamburger & elements */}
      <style>{`
        .phone-pill:hover {
          background: rgba(255, 255, 255, 0.08) !important;
          border-color: var(--accent-gold) !important;
        }
        .profile-avatar:hover {
          background: rgba(255, 255, 255, 0.15) !important;
          border-color: var(--accent-gold) !important;
        }
        @media (max-width: 992px) {
          .phone-pill {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
          .mobile-toggle-btn {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
}
