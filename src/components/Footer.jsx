import React from 'react';
import { Landmark, Phone, Mail, MapPin, Globe, Share2, Send } from 'lucide-react';

export default function Footer({ setView }) {
  const handleFooterLinkClick = (viewName) => {
    setView(viewName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer animate-fade-in">
      <div className="footer-grid">
        <div className="footer-col">
          <div className="footer-logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Landmark size={32} color="#c59b27" />
            <span style={{ fontFamily: 'var(--font-serif)', color: '#fff', fontSize: '1.8rem', fontWeight: 700 }}>
              Venue<span style={{ color: 'var(--accent-gold)' }}>Verse</span>
            </span>
          </div>
          <p className="footer-desc">
            Bespoke wedding venue discovery, interactive 360 virtual staging, and broker-free booking. Designed to bring state-of-the-art cinematic elegance to your celebratory planning.
          </p>
          <div className="footer-socials">
            <div className="social-icon-btn"><Globe size={18} /></div>
            <div className="social-icon-btn"><Share2 size={18} /></div>
            <div className="social-icon-btn"><Send size={18} /></div>
          </div>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#home" onClick={(e) => { e.preventDefault(); handleFooterLinkClick('home'); }}>Homepage</a></li>
            <li><a href="#listing" onClick={(e) => { e.preventDefault(); handleFooterLinkClick('listing'); }}>Discover Venues</a></li>
            <li><a href="#details" onClick={(e) => { e.preventDefault(); handleFooterLinkClick('details'); }}>Royal Gallery</a></li>
            <li><a href="#dashboard" onClick={(e) => { e.preventDefault(); handleFooterLinkClick('dashboard'); }}>Owner Portal</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Royal Events</h3>
          <ul className="footer-links">
            <li><a href="#listing" onClick={(e) => { e.preventDefault(); handleFooterLinkClick('listing'); }}>Imperial Weddings</a></li>
            <li><a href="#listing" onClick={(e) => { e.preventDefault(); handleFooterLinkClick('listing'); }}>Sangeet Ceremonies</a></li>
            <li><a href="#listing" onClick={(e) => { e.preventDefault(); handleFooterLinkClick('listing'); }}>Vibrant Receptions</a></li>
            <li><a href="#listing" onClick={(e) => { e.preventDefault(); handleFooterLinkClick('listing'); }}>Corporate Galas</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Concierge Desk</h3>
          <ul className="footer-links" style={{ color: '#a0a0a0', fontSize: '0.95rem' }}>
            <li style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
              <MapPin size={22} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
              <span>Royal Palace Annex, Lake Pichola Road, Udaipur, Rajasthan - 313001</span>
            </li>
            <li style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '16px' }}>
              <Phone size={18} color="var(--accent-gold)" />
              <span>+91 294 8888 777</span>
            </li>
            <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <Mail size={18} color="var(--accent-gold)" />
              <span>concierge@venueverse.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} VenueVerse Technologies Pvt Ltd. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#terms">Privacy & Cookies</a>
          <a href="#terms">Terms of Luxury Service</a>
          <a href="#terms">Broker-Free Trust Guarantee</a>
        </div>
      </div>
    </footer>
  );
}
