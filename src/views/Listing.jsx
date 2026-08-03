import React, { useState, useEffect } from 'react';
import VenueCard from '../components/VenueCard';
import { 
  SlidersHorizontal, Map, Grid, RefreshCw, X, Landmark, 
  Check, ArrowUpDown, HelpCircle, AlertCircle, Compass, ShieldCheck 
} from 'lucide-react';

export default function Listing({ venues, setView, setSelectedVenue, searchParams, setSearchParams }) {
  // State for filters
  const [filterCity, setFilterCity] = useState(searchParams.city || 'Hyderabad');
  const [filterType, setFilterType] = useState(searchParams.eventType || 'All');
  const [maxBudget, setMaxBudget] = useState(1000000); // 10 Lakhs max default
  const [guestCapacity, setGuestCapacity] = useState(searchParams.guests || 300);
  const [acType, setAcType] = useState('All'); // 'AC', 'Non-AC', 'All'
  const [foodPreference, setFoodPreference] = useState('All'); // 'Veg', 'Both', 'All'
  const [spaceType, setSpaceType] = useState('All'); // 'Indoor', 'Outdoor', 'All'
  const [sortBy, setSortBy] = useState('rating'); // 'rating', 'priceAsc', 'priceDesc'
  
  // Interactive map active pin highlight
  const [activeMapPin, setActiveMapPin] = useState(null);
  
  // Compare state
  const [comparedVenues, setComparedVenues] = useState([]);
  const [isCompareDrawerOpen, setIsCompareDrawerOpen] = useState(false);

  // Sync search parameters
  useEffect(() => {
    if (searchParams.city) setFilterCity(searchParams.city);
    if (searchParams.eventType) setFilterType(searchParams.eventType);
    if (searchParams.guests) setGuestCapacity(searchParams.guests);
  }, [searchParams]);

  // Filtering Logic
  const filteredVenues = venues.filter(v => {
    if (v.price > maxBudget) return false;
    if (v.capacity < guestCapacity) return false;
    if (acType === 'AC' && !v.specs.includes('AC')) return false;
    if (acType === 'Non-AC' && v.specs.includes('AC')) return false;
    if (foodPreference === 'Veg' && v.catering.toLowerCase().includes('non-veg')) return false;
    if (spaceType === 'Indoor' && !v.specs.includes('Indoor')) return false;
    if (spaceType === 'Outdoor' && !v.specs.includes('Outdoor')) return false;
    return true;
  });

  // Sorting Logic
  const sortedVenues = [...filteredVenues].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'priceAsc') return a.price - b.price;
    if (sortBy === 'priceDesc') return b.price - a.price;
    return 0;
  });

  // Reset Filters
  const handleResetFilters = () => {
    setFilterCity('Hyderabad');
    setFilterType('All');
    setMaxBudget(1000000);
    setGuestCapacity(300);
    setAcType('All');
    setFoodPreference('All');
    setSpaceType('All');
    setSearchParams({ city: 'Hyderabad', eventType: 'All', date: '', guests: 300 });
  };

  const handleToggleCompare = (venue) => {
    if (comparedVenues.find(v => v.id === venue.id)) {
      setComparedVenues(comparedVenues.filter(v => v.id !== venue.id));
    } else {
      if (comparedVenues.length >= 3) {
        alert("Sir, you can compare a maximum of 3 Hyderabad estates at once.");
        return;
      }
      setComparedVenues([...comparedVenues, venue]);
      setIsCompareDrawerOpen(true);
    }
  };

  // Indian format
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="listing-view main-content animate-fade-in" style={{ background: 'var(--bg-pure)', paddingBottom: '80px', color: 'var(--text-gray)' }}>
      
      {/* HEADER SECTION */}
      <section 
        style={{
          background: '#12100d',
          padding: '30px 4%',
          borderBottom: '1px solid var(--border-light)',
          textAlign: 'left',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}
      >
        <div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', color: '#ffffff', margin: 0 }}>
            Royal Venue <span>Discovery Engine</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
            Showing {sortedVenues.length} hyper-realistic Hyderabad palace matches ● direct broker-free registry
          </p>
        </div>

        {/* Sorting dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>SORT BY:</span>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <ArrowUpDown size={14} color="var(--accent-gold)" style={{ position: 'absolute', left: '12px' }} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '10px 16px 10px 36px',
                borderRadius: '30px',
                border: '1px solid var(--accent-gold)',
                background: '#0a0907',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '0.85rem',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="rating">Imperial Rating (Highest)</option>
              <option value="priceAsc">Tariff: Low to High</option>
              <option value="priceDesc">Tariff: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* CORE GRID LAYOUT */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: '300px 1fr',
          gap: '32px',
          padding: '40px 4%',
          maxWidth: '1400px',
          margin: '0 auto',
          alignItems: 'start'
        }}
        className="listing-grid-layout"
      >
        {/* STICKY FILTER SIDEBAR */}
        <aside 
          className="glass-panel"
          style={{
            position: 'sticky',
            top: '110px',
            padding: '30px 24px',
            borderRadius: '24px',
            background: 'linear-gradient(to bottom, #12100d, #0d0c0a)',
            border: '1px solid var(--border-light)',
            textAlign: 'left',
            boxShadow: 'var(--shadow-md)',
            maxHeight: 'calc(100vh - 140px)',
            overflowY: 'auto'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#ffffff', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <SlidersHorizontal size={18} color="var(--accent-gold)" /> Filter Space
            </span>
            <button 
              onClick={handleResetFilters}
              style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
            >
              RESET
            </button>
          </div>

          {/* Region selector */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-gold)', marginBottom: '8px', letterSpacing: '0.05em' }}>
              HYDERABAD DISTRICT
            </label>
            <select
              value={filterCity}
              onChange={(e) => setFilterCity(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#0a0907', border: '1px solid var(--border-light)', color: '#fff', outline: 'none', fontFamily: 'var(--font-sans)', fontSize: '0.9rem' }}
            >
              <option value="Hyderabad">All Hyderabad districts</option>
              <option value="Jubilee Hills">Jubilee Hills</option>
              <option value="Falaknuma">Falaknuma / Old City</option>
              <option value="Hi-Tech City">Hi-Tech City</option>
              <option value="Mindspace">Mindspace corridor</option>
              <option value="Begumpet">Begumpet / Secunderabad</option>
            </select>
          </div>

          {/* Budget filter slider */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', marginBottom: '8px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-gray)', letterSpacing: '0.05em' }}>MAX BUDGET / DAY</label>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-gold)' }}>₹{(maxBudget/100000).toFixed(1)}L</span>
            </div>
            <input 
              type="range"
              min="150000"
              max="1500000"
              step="50000"
              value={maxBudget}
              onChange={(e) => setMaxBudget(parseInt(e.target.value))}
              style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--accent-gold)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              <span>₹1.5 Lakhs</span>
              <span>₹15 Lakhs</span>
            </div>
          </div>

          {/* Capacity filter slider */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-gray)', letterSpacing: '0.05em' }}>MIN CAPACITY GUESTS</label>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-gold)' }}>{guestCapacity}+</span>
            </div>
            <input 
              type="range"
              min="100"
              max="2000"
              step="50"
              value={guestCapacity}
              onChange={(e) => setGuestCapacity(parseInt(e.target.value))}
              style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--accent-gold)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              <span>100 Guests</span>
              <span>2000 Guests</span>
            </div>
          </div>

          {/* AC / Non-AC filter */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-gray)', marginBottom: '8px', letterSpacing: '0.05em' }}>
              VENTILATION TYPE
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['All', 'AC', 'Non-AC'].map(type => (
                <button
                  key={type}
                  onClick={() => setAcType(type)}
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: acType === type ? 'var(--accent-gold)' : 'rgba(255,255,255,0.08)',
                    background: acType === type ? 'var(--accent-gold-light)' : 'rgba(255,255,255,0.02)',
                    color: acType === type ? 'var(--accent-gold)' : '#a0a0a0',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Space type: Indoor/Outdoor */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-gray)', marginBottom: '8px', letterSpacing: '0.05em' }}>
              LAYOUT STYLE
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['All', 'Indoor', 'Outdoor'].map(type => (
                <button
                  key={type}
                  onClick={() => setSpaceType(type)}
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: spaceType === type ? 'var(--accent-gold)' : 'rgba(255,255,255,0.08)',
                    background: spaceType === type ? 'var(--accent-gold-light)' : 'rgba(255,255,255,0.02)',
                    color: spaceType === type ? 'var(--accent-gold)' : '#a0a0a0',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Catering Veg/Non-Veg filter */}
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-gray)', marginBottom: '8px', letterSpacing: '0.05em' }}>
              CATERING CODE
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['All', 'Veg', 'Both'].map(pref => (
                <button
                  key={pref}
                  onClick={() => setFoodPreference(pref)}
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: foodPreference === pref ? 'var(--accent-gold)' : 'rgba(255,255,255,0.08)',
                    background: foodPreference === pref ? 'var(--accent-gold-light)' : 'rgba(255,255,255,0.02)',
                    color: foodPreference === pref ? 'var(--accent-gold)' : '#a0a0a0',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  {pref === 'Both' ? 'Veg & NonVeg' : pref}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* CARDS GRID & MOCK MAP SECTION */}
        <main style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* MOCK MAP PANEL INTEGRATION */}
          <div 
            className="glass-panel"
            style={{
              height: '300px',
              borderRadius: '24px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: 'var(--shadow-md)',
              border: '1px solid var(--border-gold)',
              background: '#0d0b08'
            }}
          >
            {/* Styled custom vector grid overlay representing geography */}
            <div 
              style={{
                width: '100%',
                height: '100%',
                backgroundImage: 'radial-gradient(rgba(197, 155, 39, 0.12) 1.2px, transparent 1.2px), radial-gradient(rgba(197, 155, 39, 0.12) 1.2px, #0d0b08 1.2px)',
                backgroundSize: '30px 30px',
                backgroundPosition: '0 0, 15px 15px',
                opacity: 0.6,
                position: 'absolute',
                top: 0, left: 0
              }}
            />
            {/* Water body indicator */}
            <div 
              style={{
                position: 'absolute',
                top: '50px',
                left: '25%',
                width: '320px',
                height: '150px',
                background: 'rgba(197, 180, 245, 0.08)',
                border: '1px solid rgba(197, 155, 39, 0.15)',
                borderRadius: '60px 120px 80px 100px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.25em' }}>HUSAIN SAGAR LAKE CORRIDOR</span>
            </div>

            {/* Glowing Map pins */}
            {sortedVenues.map((v, i) => {
              const isActive = activeMapPin === v.id;
              
              return (
                <div 
                  key={v.id}
                  onMouseEnter={() => setActiveMapPin(v.id)}
                  onMouseLeave={() => setActiveMapPin(null)}
                  onClick={() => { setSelectedVenue(v); setView('details'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  style={{
                    position: 'absolute',
                    left: `${v.id * 120 + 40}px`,
                    top: `${80 + (v.id * 30) % 110}px`,
                    cursor: 'pointer',
                    zIndex: isActive ? 10 : 2
                  }}
                >
                  {/* Pin glowing circle */}
                  <div 
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      background: 'var(--accent-gold)',
                      border: '2px solid #0a0907',
                      boxShadow: '0 0 10px rgba(197, 155, 39, 0.8)',
                      position: 'relative'
                    }}
                  >
                    <div 
                      style={{
                        position: 'absolute',
                        top: '-4px', left: '-4px', right: '-4px', bottom: '-4px',
                        borderRadius: '50%',
                        border: '1px solid var(--accent-gold)',
                        animation: 'pulse 1.8s infinite'
                      }}
                    />
                  </div>

                  {/* Hover Popup Label */}
                  {isActive && (
                    <div 
                      style={{
                        position: 'absolute',
                        bottom: '24px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: '#12100d',
                        color: '#ffffff',
                        padding: '10px 14px',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                        border: '1px solid var(--accent-gold)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        zIndex: 10
                      }}
                    >
                      <span>{v.name}</span>
                      <span style={{ color: 'var(--accent-gold)', fontSize: '0.7rem' }}>{formatPrice(v.price)} / Day</span>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Map Header Floating Overlay */}
            <div 
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'rgba(10, 9, 7, 0.82)',
                backdropFilter: 'blur(8px)',
                padding: '8px 16px',
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#ffffff',
                border: '1px solid var(--border-gold)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Compass size={14} color="var(--accent-gold)" />
              HYDERABAD ARCHITECTURAL LIVE REGISTRY MAP
            </div>
          </div>

          {/* VENUES CARDS GRID */}
          {sortedVenues.length > 0 ? (
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '24px'
              }}
            >
              {sortedVenues.map(venue => (
                <VenueCard 
                  key={venue.id} 
                  venue={venue} 
                  onSelect={(v) => { setSelectedVenue(v); setView('details'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  onToggleCompare={handleToggleCompare}
                  isCompared={comparedVenues.some(cv => cv.id === venue.id)}
                />
              ))}
            </div>
          ) : (
            <div 
              style={{
                background: '#12100d',
                padding: '80px 4%',
                borderRadius: '24px',
                border: '1px dashed var(--border-gold)',
                textAlign: 'center'
              }}
            >
              <AlertCircle size={48} color="var(--accent-gold)" style={{ margin: '0 auto 20px' }} />
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#ffffff', marginBottom: '8px' }}>
                No Matching Estates Found
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '400px', margin: '0 auto 24px' }}>
                Sir, there are no venues matching your exact specifications. Try shifting the capacity scale or lowering filters to reveal elite Hyderabad palace listings.
              </p>
              <button className="btn-gold" onClick={handleResetFilters}>
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>

      {/* FLOATING COMPARE DRAWER (HYPER-REALISTIC SPECIFICATION COMPARISONS) */}
      {isCompareDrawerOpen && comparedVenues.length > 0 && (
        <div 
          style={{
            position: 'fixed',
            bottom: 0, left: 0, right: 0,
            background: 'rgba(10,9,7,0.98)',
            borderTop: '3px solid var(--accent-gold)',
            color: '#fff',
            padding: '24px 4%',
            zIndex: 1000,
            boxShadow: '0 -10px 45px rgba(0,0,0,0.8)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '24px',
            animation: 'slideUp 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
          }}
        >
          <div style={{ textAlign: 'left' }}>
            <span style={{ color: 'var(--accent-gold)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', display: 'block' }}>SIDE-BY-SIDE PLATFORM COMPARISON</span>
            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#fff', margin: 0 }}>
              Royal Comparison Deck
            </h4>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>({comparedVenues.length} of 3 Selected)</span>
          </div>

          {/* Cards to Compare preview row */}
          <div style={{ display: 'flex', gap: '20px', flex: 1, justifyItems: 'center', justifyContent: 'center' }}>
            {comparedVenues.map(cv => (
              <div 
                key={cv.id} 
                style={{
                  background: '#1a1612',
                  padding: '12px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  border: '1px solid rgba(197,155,39,0.3)',
                  position: 'relative',
                  minWidth: '220px'
                }}
              >
                <img 
                  src={cv.image} 
                  alt={cv.name} 
                  style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }}
                />
                <div style={{ textAlign: 'left', minWidth: 0 }}>
                  <h5 style={{ fontFamily: 'var(--font-serif)', fontSize: '0.95rem', margin: 0, color: '#fff', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{cv.name}</h5>
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold)' }}>{formatPrice(cv.price)} / Day</span>
                </div>
                <button 
                  onClick={() => handleToggleCompare(cv)}
                  style={{
                    position: 'absolute',
                    top: '-6px', right: '-6px',
                    width: '18px', height: '18px',
                    borderRadius: '50%',
                    background: 'red', color: '#fff',
                    border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.65rem'
                  }}
                >
                  <X size={10} />
                </button>
              </div>
            ))}
          </div>

          {/* Compare actions */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              className="btn-gold"
              onClick={() => {
                alert(`Sir, comparing granular Hyderabad operations:\n\n${comparedVenues.map(c => `✦ ${c.name}\n  - Location: ${c.location}\n  - Base Price: ${formatPrice(c.price)}/Day\n  - Capacity: ${c.capacity} Guests\n  - Metro Distance: ${c.metroDistance}\n  - Valet Parking: ${c.parking}\n  - Bridal Suites: ${c.bridalSuites}\n  - DG Backup: ${c.backup}`).join('\n\n')}`);
              }}
              style={{ fontSize: '0.8rem', padding: '10px 20px' }}
            >
              Compare Specifications
            </button>
            <button 
              style={{ background: 'transparent', color: '#fff', border: '1px solid #444', borderRadius: '30px', padding: '10px 16px', fontSize: '0.8rem', cursor: 'pointer' }}
              onClick={() => { setComparedVenues([]); setIsCompareDrawerOpen(false); }}
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Embedded keyframe styles for pulse animation */}
      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @media (max-width: 900px) {
          .listing-grid-layout {
            grid-template-columns: 1fr !important;
          }
          aside {
            position: relative !important;
            top: 0 !important;
            max-height: none !important;
          }
        }
      `}</style>
    </div>
  );
}
