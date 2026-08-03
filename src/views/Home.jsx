import React, { useState } from 'react';
import VenueCard from '../components/VenueCard';
import { 
  Search, MapPin, Calendar, Users, ShieldCheck, Sparkles, 
  Tv, DollarSign, Eye, BadgeCheck, CheckCircle2, ChevronRight, 
  Quote, Landmark, CircleCheck, Info, Award, CalendarDays, Percent, ShieldAlert, Star
} from 'lucide-react';

export default function Home({ venues, setView, setSelectedVenue, setSearchParams }) {
  // Hero Search states
  const [city, setCity] = useState('Hyderabad');
  const [eventType, setEventType] = useState('Weddings');
  const [date, setDate] = useState('2025-12-15');
  const [guests, setGuests] = useState(300);

  // AI Planner Modal states
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [totalBudget, setTotalBudget] = useState(1500000); // 15 Lakhs default

  const handleHeroSearch = () => {
    setSearchParams({
      city,
      eventType,
      date,
      guests
    });
    setView('listing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // AI Calculations
  const calcVenueShare = () => Math.round(totalBudget * 0.35);
  const calcCateringShare = () => Math.round(totalBudget * 0.45);
  const calcDecorShare = () => Math.round(totalBudget * 0.20);

  const getAIRecommendations = () => {
    const venueLimit = calcVenueShare();
    return venues.filter(v => v.price <= venueLimit).slice(0, 2);
  };

  return (
    <div className="home-view" style={{ backgroundColor: 'var(--bg-pure)', color: 'var(--text-gray)' }}>
      
      {/* HERO SECTION */}
      <section 
        className="hero-section animate-fade-in"
        style={{
          position: 'relative',
          height: '100vh',
          minHeight: '800px',
          backgroundImage: `url('https://images.unsplash.com/photo-1598977123418-45f04b61522e?q=80&w=1600')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          color: '#ffffff',
          textAlign: 'center',
          padding: '0 4%',
          overflow: 'hidden'
        }}
      >
        {/* Immersive Dark overlay gradient for cinematic contrast */}
        <div 
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'linear-gradient(to bottom, rgba(10,9,7,0.4) 0%, rgba(10,9,7,0.85) 100%)',
            zIndex: 1
          }}
        />

        {/* 60 FPS Hardware-Accelerated CSS Gold Floating Particles Overlay */}
        <div className="gold-particles-overlay" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', zIndex: 2, overflow: 'hidden' }}>
          {Array.from({ length: 15 }).map((_, i) => {
            const size = Math.random() * 4 + 2;
            const left = Math.random() * 100;
            const delay = Math.random() * 8;
            const duration = Math.random() * 12 + 8;
            return (
              <div 
                key={i}
                style={{
                  position: 'absolute',
                  bottom: '-20px',
                  left: `${left}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  background: 'var(--gold-gradient)',
                  borderRadius: '50%',
                  opacity: Math.random() * 0.6 + 0.2,
                  boxShadow: '0 0 8px #c59b27',
                  animation: `floatUp ${duration}s linear infinite`,
                  animationDelay: `${delay}s`
                }}
              />
            );
          })}
        </div>

        {/* Hero Content Area */}
        <div style={{ position: 'relative', zIndex: 3, maxWidth: '1000px', marginBottom: '36px' }}>
          <span 
            className="animate-slide-up"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.25em',
              color: 'var(--accent-gold)',
              marginBottom: '16px',
              display: 'inline-block'
            }}
          >
            ✦ PREMIUM VENUES • ZERO BROKERS • INSTANT BOOKING ✦
          </span>
          <h1 
            className="animate-slide-up"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '4.8rem',
              lineHeight: 1.1,
              marginBottom: '20px',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              color: '#ffffff'
            }}
          >
            Book Your Perfect Venue <br/>
            <span className="serif-italic text-gold" style={{ fontStyle: 'italic' }}>
              Without Brokers
            </span>
          </h1>
          <p 
            className="animate-slide-up"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '1.15rem',
              color: 'var(--text-gray)',
              maxWidth: '650px',
              margin: '0 auto',
              fontWeight: 300,
              lineHeight: 1.6
            }}
          >
            India's most trusted platform for verified function halls, wedding venues & event spaces.
          </p>
        </div>

        {/* FLOATING WHITE SEARCH BAR (EXACT SCREENSHOT STYLE) */}
        <div 
          className="search-bar-container animate-slide-up"
          style={{
            position: 'relative',
            zIndex: 3,
            width: '100%',
            maxWidth: '1150px',
            background: '#ffffff',
            borderRadius: '100px',
            padding: '12px 16px 12px 36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', flex: 1, gap: '20px', textAlign: 'left' }}>
            
            {/* Location selector */}
            <div style={{ flex: 1.2 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', fontWeight: 800, color: '#888888', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <MapPin size={11} color="var(--accent-gold)" /> LOCATION
              </label>
              <select 
                value={city} 
                onChange={(e) => setCity(e.target.value)}
                style={{
                  width: '100%', border: 'none', background: 'transparent',
                  fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 600,
                  color: '#1a1a1a', outline: 'none', cursor: 'pointer'
                }}
              >
                <option value="Hyderabad">Hyderabad, Telangana</option>
                <option value="Udaipur">Udaipur, Rajasthan</option>
                <option value="Jaipur">Jaipur, Rajasthan</option>
                <option value="Goa">Goa, Beachfront</option>
                <option value="Mumbai">Mumbai, Maharashtra</option>
                <option value="Delhi NCR">Delhi NCR Region</option>
              </select>
            </div>

            <div style={{ width: '1px', height: '36px', background: '#eaeaea' }}></div>

            {/* Celebration selector */}
            <div style={{ flex: 1.2 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', fontWeight: 800, color: '#888888', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <Sparkles size={11} color="var(--accent-gold)" /> CELEBRATION
              </label>
              <select 
                value={eventType} 
                onChange={(e) => setEventType(e.target.value)}
                style={{
                  width: '100%', border: 'none', background: 'transparent',
                  fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 600,
                  color: '#1a1a1a', outline: 'none', cursor: 'pointer'
                }}
              >
                <option value="Weddings">Wedding Ceremony</option>
                <option value="Reception">Royal Reception</option>
                <option value="Sangeet">Sangeet & Mehendi</option>
                <option value="Engagement">Engagement Lock</option>
                <option value="Corporate Events">Corporate Gala</option>
              </select>
            </div>

            <div style={{ width: '1px', height: '36px', background: '#eaeaea' }}></div>

            {/* Date Input */}
            <div style={{ flex: 1 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', fontWeight: 800, color: '#888888', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <Calendar size={11} color="var(--accent-gold)" /> DATE
              </label>
              <input 
                type="text"
                value="15 Dec 2025 - 16 Dec 2025"
                readOnly
                onClick={() => alert("Sir, launching Peak Season Date Selection deck.")}
                style={{
                  width: '100%', border: 'none', background: 'transparent',
                  fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 600,
                  color: '#1a1a1a', outline: 'none', cursor: 'pointer'
                }}
              />
            </div>

            <div style={{ width: '1px', height: '36px', background: '#eaeaea' }}></div>

            {/* Guests Selector */}
            <div style={{ flex: 1 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', fontWeight: 800, color: '#888888', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <Users size={11} color="var(--accent-gold)" /> GUESTS
              </label>
              <select 
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value))}
                style={{
                  width: '100%', border: 'none', background: 'transparent',
                  fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 600,
                  color: '#1a1a1a', outline: 'none', cursor: 'pointer'
                }}
              >
                <option value="300">300 Guests</option>
                <option value="500">500 Guests</option>
                <option value="800">800 Guests</option>
                <option value="1200">1200+ Guests</option>
              </select>
            </div>

          </div>

          {/* Golden Circular Search Action CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }} className="search-bar-right">
            <button 
              onClick={handleHeroSearch}
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                background: 'var(--gold-gradient)',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 20px rgba(197, 155, 39, 0.3)',
                transition: 'var(--transition-smooth)'
              }}
              className="search-circle-btn"
            >
              <Search size={20} color="#0a0907" strokeWidth={2.5} />
            </button>
            <div style={{ textAlign: 'left', paddingRight: '16px' }}>
              <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#0a0907', letterSpacing: '0.05em', textTransform: 'uppercase' }}>SEARCH VENUES</span>
              <span style={{ display: 'block', fontSize: '0.65rem', color: '#888888', fontWeight: 600 }}>Best venues for you</span>
            </div>
          </div>
        </div>

        {/* 4 LUXURY TRUST BADGES BELOW SEARCH BAR */}
        <div 
          className="animate-slide-up"
          style={{
            marginTop: '36px',
            display: 'flex',
            justifyContent: 'center',
            gap: '40px',
            flexWrap: 'wrap',
            zIndex: 3
          }}
        >
          {[
            { title: 'Real-time Availability', desc: 'Live calendar sync' },
            { title: 'Instant Confirmation', desc: 'Lock in 2 mins' },
            { title: 'Transparent Pricing', desc: 'No hidden charges' },
            { title: 'Verified Venues', desc: '100% Trusted' }
          ].map((bdg, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'left' }}>
              <div 
                style={{
                  width: '26px', height: '26px', borderRadius: '50%',
                  background: 'rgba(197, 155, 39, 0.15)',
                  border: '1px solid rgba(197, 155, 39, 0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--accent-gold)'
                }}
              >
                <CheckCircle2 size={14} fill="none" />
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#ffffff' }}>{bdg.title}</span>
                <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>{bdg.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED LUXURY VENUES GRID */}
      <section style={{ padding: '80px 4% 60px', backgroundColor: 'var(--bg-pure)' }}>
        <div style={{ maxWidth: '1350px', margin: '0 auto' }}>
          
          {/* Header Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
            <div style={{ textAlign: 'left' }}>
              <span className="section-tag" style={{ margin: 0 }}>✦ HANDPICKED SELECTIONS</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.8rem', color: '#ffffff', margin: '8px 0 4px' }}>
                Featured Luxury Venues
              </h2>
              <p style={{ color: 'var(--accent-gold)', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.05em', margin: 0 }}>
                Handpicked premium venues with exceptional ratings
              </p>
            </div>
            <button 
              className="btn-outline-gold" 
              onClick={() => { setView('listing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              style={{ fontSize: '0.75rem', padding: '10px 20px', textTransform: 'uppercase', letterSpacing: '0.1em' }}
            >
              VIEW ALL VENUES →
            </button>
          </div>

          {/* 5-COLUMN FEATURED CARDS GRID (INCLUDING AI CARD) */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '20px',
              alignItems: 'stretch'
            }}
            className="featured-palaces-grid"
          >
            {/* Direct 4 screenshot cards */}
            {venues.slice(0, 4).map(venue => (
              <VenueCard 
                key={venue.id} 
                venue={venue} 
                onSelect={(v) => { setSelectedVenue(v); setView('details'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                onToggleCompare={() => {}}
                isCompared={false}
              />
            ))}

            {/* OPULENT DUSTY GOLD CIRCUITS AI BUDGET CARD (5TH ITEM) */}
            <div 
              style={{
                background: 'linear-gradient(135deg, #181410 0%, #0d0b08 100%)',
                border: '1px solid var(--accent-gold)',
                borderRadius: '20px',
                padding: '28px 24px',
                boxShadow: 'var(--shadow-gold)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="featured-ai-card"
            >
              {/* Circular circuit mock patterns */}
              <div 
                style={{
                  position: 'absolute',
                  top: '-20%', left: '-20%',
                  width: '160px', height: '160px',
                  borderRadius: '50%',
                  border: '1px dashed rgba(197, 155, 39, 0.08)',
                  pointerEvents: 'none'
                }}
              />

              <div style={{ textAlign: 'left', zIndex: 2 }}>
                <span 
                  style={{ 
                    fontFamily: 'var(--font-serif)', 
                    fontSize: '1.6rem', 
                    fontWeight: 700, 
                    color: '#ffffff',
                    lineHeight: 1.25,
                    display: 'block' 
                  }}
                >
                  AI Budget Planner
                </span>
                <span 
                  style={{ 
                    display: 'block', 
                    fontSize: '0.75rem', 
                    color: 'var(--accent-gold)', 
                    fontWeight: 600,
                    marginTop: '4px' 
                  }}
                >
                  Smart recommendations within your budget
                </span>
              </div>

              {/* Glowing calculator representation */}
              <div 
                style={{ 
                  margin: '32px auto',
                  width: '120px', height: '120px',
                  borderRadius: '24px',
                  background: 'rgba(197, 155, 39, 0.03)',
                  border: '1px solid rgba(197, 155, 39, 0.35)',
                  boxShadow: '0 0 30px rgba(197,155,39,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  zIndex: 2
                }}
              >
                {/* Visual grid representing buttons */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', width: '60px' }}>
                  <div style={{ height: '10px', background: 'rgba(197,155,39,0.3)', borderRadius: '2px' }}></div>
                  <div style={{ height: '10px', background: 'rgba(197,155,39,0.3)', borderRadius: '2px' }}></div>
                  <div style={{ height: '10px', background: 'var(--accent-gold)', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyCenter: 'center', justifyContent: 'center', color: '#0a0907', fontSize: '0.55rem', fontWeight: 800 }}>AI</div>
                  <div style={{ height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}></div>
                  <div style={{ height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}></div>
                  <div style={{ height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}></div>
                  <div style={{ height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}></div>
                  <div style={{ height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}></div>
                  <div style={{ height: '10px', background: 'var(--accent-gold)', borderRadius: '2px' }}></div>
                </div>
              </div>

              {/* Action Trigger */}
              <button 
                className="btn-gold"
                onClick={() => setIsAIModalOpen(true)}
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  borderRadius: '30px',
                  zIndex: 2
                }}
              >
                TRY AI PLANNER →
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* LUXURY GOLD STATISTICS RIBBON DASHBOARD */}
      <section style={{ padding: '40px 4% 60px', backgroundColor: 'var(--bg-pure)' }}>
        <div 
          style={{
            maxWidth: '1350px',
            margin: '0 auto',
            background: 'linear-gradient(to right, rgba(18,16,13,0.95), rgba(28,24,20,0.95))',
            border: '1px solid var(--border-gold)',
            borderRadius: '24px',
            padding: '30px 4%',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '24px',
            alignItems: 'center',
            boxShadow: 'var(--shadow-md)'
          }}
        >
          {[
            { value: '12,547+', label: 'Verified Bookings', icon: <Landmark size={18} /> },
            { value: '2.8M+', label: 'Monthly Active Users', icon: <Users size={18} /> },
            { value: '4.92/5', label: 'Couple Rating', icon: <Star size={18} /> },
            { value: '₹850 Cr+', label: 'Bookings Secured', icon: <DollarSign size={18} /> },
            { value: 'Avg. 4m', label: 'CRM Response Rate', icon: <MapPin size={18} /> },
            { value: '99.7%', label: 'Escrow Success Rate', icon: <CheckCircle2 size={18} /> }
          ].map((st, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'left' }}>
              <div 
                style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: 'var(--accent-gold-light)',
                  color: 'var(--accent-gold)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '1px solid rgba(197, 155, 39, 0.3)',
                  flexShrink: 0
                }}
              >
                {st.icon}
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-sans)', lineHeight: 1.2 }}>
                  {st.value}
                </span>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {st.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONCIERGE TRUST BAR FOOTER */}
      <section style={{ padding: '30px 4% 80px', backgroundColor: 'var(--bg-pure)' }}>
        <div 
          style={{
            maxWidth: '1350px',
            margin: '0 auto',
            background: 'rgba(18,16,13,0.5)',
            border: '1px solid var(--border-light)',
            borderRadius: '20px',
            padding: '24px 3%',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '24px',
            alignItems: 'center'
          }}
        >
          {[
            { title: '360° Virtual Tours', desc: 'Experience before you book', icon: <Eye size={18} /> },
            { title: 'Real-time Availability', desc: 'Live calendar updates', icon: <CalendarDays size={18} /> },
            { title: 'Instant Booking', desc: 'Confirm in just 2 mins', icon: <CheckCircle2 size={18} /> },
            { title: 'Secure Payments', desc: '100% safe & secure', icon: <ShieldCheck size={18} /> },
            { title: '24/7 Concierge', desc: 'Your personal expert', icon: <Users size={18} /> },
            { title: 'Best Price Guarantee', desc: 'Lowest price promise', icon: <Percent size={18} /> }
          ].map((trst, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'left' }}>
              <div style={{ color: 'var(--accent-gold)', flexShrink: 0 }}>
                {trst.icon}
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#ffffff' }}>
                  {trst.title}
                </span>
                <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  {trst.desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ACTIVE AI PLANNER POPUP MODAL (RETAINING ORIGINAL AMAZING SLIDER LOGIC) */}
      {isAIModalOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1100,
            padding: '20px',
            animation: 'fadeIn 0.3s ease'
          }}
          onClick={() => setIsAIModalOpen(false)}
        >
          <div 
            style={{
              background: 'linear-gradient(135deg, #181512 0%, #0d0b08 100%)',
              border: '2px solid var(--accent-gold)',
              borderRadius: '24px',
              padding: '40px 32px',
              maxWidth: '800px',
              width: '100%',
              boxShadow: 'var(--shadow-gold)',
              position: 'relative',
              textAlign: 'left'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setIsAIModalOpen(false)}
              style={{
                position: 'absolute',
                top: '20px', right: '20px',
                background: 'transparent', border: 'none',
                color: '#fff', cursor: 'pointer',
                fontSize: '1.2rem'
              }}
            >
              ✕
            </button>

            <span className="section-tag">VENUEVERSE INTELLIGENCE</span>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: '#fff', marginTop: '4px', marginBottom: '16px' }}>
              Interactive AI Budget Planner
            </h3>
            <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', marginBottom: '24px' }}>
              Set your target celebration budget. The VenueVerse algorithm distributes funds across operations instantly and returns active Hyderabad estate options matching your parameters.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '32px', alignItems: 'start' }} className="modal-split">
              {/* Controls Column */}
              <div>
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-light)', padding: '20px', borderRadius: '16px', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)' }}>TOTAL TARIFF</span>
                    <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-gold)' }}>₹{(totalBudget/100000).toFixed(1)}L</span>
                  </div>
                  <input 
                    type="range"
                    min="500000"
                    max="5000000"
                    step="50000"
                    value={totalBudget}
                    onChange={(e) => setTotalBudget(parseInt(e.target.value))}
                    style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--accent-gold)' }}
                  />
                  <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                    <span>₹5L</span>
                    <span>₹50L</span>
                  </div>
                </div>

                {/* Distributions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: '12px', borderLeft: '4px solid var(--accent-gold)' }}>
                    <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)' }}>VENUE (35%)</span>
                    <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>₹{calcVenueShare().toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: '12px', borderLeft: '4px solid #10b981' }}>
                    <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)' }}>CATERING (45%)</span>
                    <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>₹{calcCateringShare().toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: '12px', borderLeft: '4px solid #f59e0b' }}>
                    <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)' }}>DECOR (20%)</span>
                    <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>₹{calcDecorShare().toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Recommendations Column */}
              <div>
                <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Sparkles size={16} color="var(--accent-gold)" /> Compatible Direct Bookings
                </h4>
                {getAIRecommendations().length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {getAIRecommendations().map(rec => (
                      <div 
                        key={rec.id}
                        onClick={() => { setSelectedVenue(rec); setView('details'); setIsAIModalOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid var(--border-light)',
                          borderRadius: '12px',
                          padding: '12px',
                          display: 'flex', gap: '12px', alignItems: 'center',
                          cursor: 'pointer', transition: 'var(--transition-fast)'
                        }}
                        className="modal-rec-row"
                      >
                        <img src={rec.image} alt={rec.name} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <h5 style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', margin: 0, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', color: '#fff' }}>{rec.name}</h5>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rec.location}</span>
                          <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-gold)' }}>₹{rec.price.toLocaleString('en-IN')} / Day</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ padding: '20px', border: '1px dashed var(--accent-gold)', borderRadius: '12px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    Sir, please increase total budget limits to discover luxury direct palace matches.
                  </div>
                )}

                <button 
                  className="btn-gold"
                  onClick={() => { setIsAIModalOpen(false); setView('listing'); }}
                  style={{ width: '100%', justifyContent: 'center', marginTop: '24px', borderRadius: '30px' }}
                >
                  Discover All Matching Palaces
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Dynamic Keyframes injected */}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% { transform: translateY(-105vh) rotate(360deg); opacity: 0; }
        }
        .search-circle-btn:hover {
          transform: scale(1.05) rotate(90deg) !important;
          box-shadow: 0 10px 25px rgba(197, 155, 39, 0.45) !important;
        }
        .featured-ai-card:hover {
          border-color: #ffffff !important;
          box-shadow: 0 15px 40px rgba(197, 155, 39, 0.25) !important;
          transform: translateY(-8px);
        }
        .featured-ai-card {
          transition: var(--transition-smooth) !important;
        }
        .modal-rec-row:hover {
          background: rgba(255,255,255,0.06) !important;
          border-color: var(--accent-gold) !important;
        }
        @media (max-width: 992px) {
          .search-bar-container {
            flex-direction: column !important;
            border-radius: 24px !important;
            padding: 24px !important;
            gap: 16px !important;
          }
          .search-bar-container div {
            width: 100% !important;
          }
          .search-bar-container div div {
            display: none !important; /* hide dividers */
          }
          .search-bar-right {
            width: 100% !important;
            justify-content: center !important;
            padding-right: 0 !important;
            margin-top: 10px !important;
          }
          .modal-split {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>
    </div>
  );
}
