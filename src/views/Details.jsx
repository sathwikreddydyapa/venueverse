import React, { useState, useEffect } from 'react';
import { 
  Star, Heart, MapPin, Users, Utensils, ShieldCheck, Sparkles, 
  Tv, Wind, BatteryCharging, Car, Award, Calendar, ChevronLeft, 
  ChevronRight, Lock, Play, Video, Eye, CircleCheck, Info, RefreshCw, Train
} from 'lucide-react';

export default function Details({ venue, venues, setView, setSelectedVenue }) {
  const activeVenue = venue || venues[0];

  // Booking states
  const [selectedDate, setSelectedDate] = useState(20); // 20th of December
  const [selectedSlot, setSelectedSlot] = useState('Full Day'); 
  const [guestCount, setGuestCount] = useState(500);
  const [isBooked, setIsBooked] = useState(false);
  const [isBookingLoading, setIsBookingLoading] = useState(false);

  // Gallery slider state
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  // 360 Virtual Tour Node state
  const [active360Node, setActive360Node] = useState('Ballroom');
  const [zoom360, setZoom360] = useState(false);

  const galleryImages = [
    activeVenue.image,
    'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800', // banquet hall
    'https://images.unsplash.com/photo-1545232979-8bf34eb9757b?q=80&w=800', // courtyard
    'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=800', // lawn
    'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800'  // ballroom night
  ];

  const tourNodes = {
    Ballroom: {
      name: 'Grand Imperial Ballroom',
      img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200',
      desc: '360° Panoramic sweep of volumetric crystal chandeliers and traditional gold pillars.'
    },
    Courtyard: {
      name: 'Royal Heritage Courtyard',
      img: 'https://images.unsplash.com/photo-1545232979-8bf34eb9757b?q=80&w=1200',
      desc: '360° Open-air stone courtyard framed by carved bronze arches.'
    },
    Lakeside: {
      name: 'Waterfront Sunset Pavilion',
      img: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1200',
      desc: '360° Volumetric lawn overview overlooking Husain Sagar wavefront.'
    }
  };

  // Pricing calculations with peak surge factors
  const getSlotPriceMultiplier = () => {
    if (selectedSlot === 'Morning') return 0.6;
    if (selectedSlot === 'Evening') return 0.8;
    return 1.0;
  };

  const getSurgeMultiplier = () => {
    // 20th and 21st are super peak Muhurtham dates (1.3x Nizam surge!)
    if ([20, 21].includes(selectedDate)) return activeVenue.surgeFactor;
    return 1.0;
  };

  const basePrice = Math.round(activeVenue.price * getSlotPriceMultiplier() * getSurgeMultiplier());
  const cleaningFee = 35000;
  const securityDeposit = 150000;
  const taxRate = 0.18;
  const taxes = Math.round((basePrice + cleaningFee) * taxRate);
  const totalTariff = basePrice + cleaningFee + securityDeposit + taxes;

  const handleBookingSubmit = () => {
    setIsBookingLoading(true);
    setTimeout(() => {
      setIsBookingLoading(false);
      setIsBooked(true);
    }, 1800);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handle360NodeSwitch = (nodeKey) => {
    setZoom360(true);
    setTimeout(() => {
      setActive360Node(nodeKey);
      setZoom360(false);
    }, 450);
  };

  return (
    <div className="details-view main-content animate-fade-in" style={{ backgroundColor: 'var(--bg-pure)', paddingBottom: '100px', color: 'var(--text-gray)' }}>
      
      {/* HEADER HERO CONTAINER */}
      <section style={{ backgroundColor: '#12100d', borderBottom: '1px solid var(--border-light)', padding: '24px 4% 40px' }}>
        
        {/* Back Link */}
        <div 
          onClick={() => setView('listing')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--accent-gold)',
            fontSize: '0.9rem',
            fontWeight: 700,
            cursor: 'pointer',
            marginBottom: '20px',
            transition: 'var(--transition-fast)'
          }}
          className="back-btn"
        >
          <ChevronLeft size={16} /> BACK TO HYDERABAD REGISTRY
        </div>

        {/* Title and crm indicators */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px', marginBottom: '24px', textAlign: 'left' }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.8rem', color: '#ffffff', margin: 0, fontWeight: 500 }}>
              {activeVenue.name}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '10px', color: 'var(--text-muted)', fontSize: '0.95rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Star size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />
                <span style={{ fontWeight: 700, color: '#ffffff' }}>{activeVenue.rating}</span>
                <span style={{ color: 'var(--text-muted)' }}>({activeVenue.reviewsCount} authentic couples reviews)</span>
              </div>
              <span>●</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={16} color="var(--accent-gold)" />
                <span style={{ color: '#fff', fontWeight: 600 }}>{activeVenue.location}, Hyderabad</span>
              </div>
              <span>●</span>
              <span 
                style={{ 
                  color: '#10b981', 
                  fontWeight: 700, 
                  background: 'rgba(16,185,129,0.08)', 
                  border: '1px solid rgba(16,185,129,0.25)', 
                  padding: '3px 10px', 
                  borderRadius: '30px',
                  fontSize: '0.75rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <RefreshCw size={11} className="animate-spin" /> {activeVenue.crmSync}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ background: 'transparent', border: '1px solid var(--accent-gold)', color: 'var(--accent-gold)', borderRadius: '30px', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>
              <Heart size={16} /> Save Estate
            </button>
            <button style={{ background: 'var(--gold-gradient)', border: 'none', color: '#0a0907', borderRadius: '30px', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>
              Share Staging
            </button>
          </div>
        </div>

        {/* LUXURY AIRBNB STYLE PHOTOGRAPHY GRID */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr',
            gridTemplateRows: '220px 220px',
            gap: '16px',
            borderRadius: '24px',
            overflow: 'hidden',
            marginBottom: '32px',
            border: '1px solid var(--border-gold)'
          }}
          className="luxury-gallery-grid"
        >
          {/* Main image */}
          <div 
            style={{ gridRow: 'span 2', position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
            onClick={() => setActiveImgIdx(0)}
          >
            <img 
              src={galleryImages[0]} 
              alt="Palace facade" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'var(--transition-smooth)' }}
              className="gallery-hover"
            />
          </div>

          {/* Sub images */}
          {galleryImages.slice(1, 5).map((imgUrl, index) => (
            <div 
              key={index}
              style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
              onClick={() => setActiveImgIdx(index + 1)}
            >
              <img 
                src={imgUrl} 
                alt={`Detail ${index}`} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'var(--transition-smooth)' }}
                className="gallery-hover"
              />
              {index === 3 && (
                <div 
                  style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(10,9,7,0.72)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.4rem',
                    fontWeight: 600,
                    border: '1px solid var(--accent-gold)'
                  }}
                >
                  + View Gallery
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CORE COLUMNS GRID */}
      <section 
        style={{
          display: 'grid',
          gridTemplateColumns: '1.7fr 1fr',
          gap: '40px',
          padding: '40px 4%',
          maxWidth: '1350px',
          margin: '0 auto',
          alignItems: 'start'
        }}
        className="details-grid-layout"
      >
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', textAlign: 'left' }}>
          
          {/* DESCRIPTION */}
          <div style={{ background: '#12100d', padding: '32px', borderRadius: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#ffffff', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={22} color="var(--accent-gold)" /> Grand Heritage Staging Description
            </h3>
            <p style={{ color: 'var(--text-gray)', fontSize: '1rem', lineHeight: '1.7', marginBottom: '20px' }}>
              Sir, the {activeVenue.name} represents the absolute pinnacle of luxury celebration structures in Hyderabad's premier {activeVenue.location} corridor. Located just {activeVenue.metroDistance.split('from')[0]}, it hosts breathtaking Telugu and fusion wedding banquets under royal concierge stewardship.
            </p>
            <p style={{ color: 'var(--text-gray)', fontSize: '1rem', lineHeight: '1.7' }}>
              Unlike static catalog sites, VenueVerse connects direct CRM integration into resort operations, guaranteeing 100% direct calendar locks, zero broker tariffs, and direct cost coordination for catering, decors, and licensing logistics.
            </p>
          </div>

          {/* OPERATIONAL METADATA GRID */}
          <div style={{ background: '#12100d', padding: '32px', borderRadius: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#ffffff', marginBottom: '24px' }}>
              Granular Venue <span>Specifications & Features</span>
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
              {[
                { name: 'Catering Code', val: activeVenue.catering, icon: <Utensils size={18} /> },
                { name: 'Valet Parking', val: activeVenue.parking, icon: <Car size={18} /> },
                { name: 'Bridal changing Suites', val: activeVenue.bridalSuites, icon: <Award size={18} /> },
                { name: 'Power Backup Protection', val: activeVenue.backup, icon: <BatteryCharging size={18} /> },
                { name: 'Air Ventilation system', val: activeVenue.acType, icon: <Wind size={18} /> },
                { name: 'Metro Access', val: activeVenue.metroDistance, icon: <Train size={18} /> }
              ].map((spec, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', background: 'rgba(255,255,255,0.01)', padding: '16px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.03)' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', justifyCenter: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {spec.icon}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>{spec.name}</span>
                    <span style={{ display: 'block', fontSize: '0.9rem', color: '#ffffff', fontWeight: 600, marginTop: '4px', lineHeight: 1.3 }}>{spec.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 360-DEGREE VIRTUAL TOUR SIMULATOR */}
          <div 
            style={{ 
              background: '#12100d', 
              padding: '32px', 
              borderRadius: '24px', 
              border: '1px solid var(--border-gold)', 
              boxShadow: 'var(--shadow-gold)',
              position: 'relative'
            }}
          >
            <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span className="section-tag" style={{ margin: 0 }}>VENUEVERSE METAVERSE</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#ffffff', marginTop: '4px' }}>
                  Interactive <span>360° Virtual Walkthrough</span>
                </h3>
              </div>

              {/* Node selector tabs */}
              <div style={{ display: 'flex', gap: '8px', background: '#0a0907', padding: '4px', borderRadius: '30px' }}>
                {Object.keys(tourNodes).map(nodeKey => (
                  <button
                    key={nodeKey}
                    onClick={() => handle360NodeSwitch(nodeKey)}
                    style={{
                      background: active360Node === nodeKey ? 'var(--gold-gradient)' : 'transparent',
                      color: active360Node === nodeKey ? '#0a0907' : '#ffffff',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'var(--transition-fast)'
                    }}
                  >
                    {nodeKey}
                  </button>
                ))}
              </div>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
              {tourNodes[active360Node].desc} Grab map coordinates and slide nodes to visualize structural volumes.
            </p>

            <div 
              style={{
                height: '420px',
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid var(--accent-gold)'
              }}
            >
              <img 
                src={tourNodes[active360Node].img} 
                alt="360 View"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: zoom360 ? 'blur(10px) scale(1.05)' : 'none',
                  transition: 'filter 0.4s ease, transform 0.4s ease'
                }}
              />

              <div 
                style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  background: 'radial-gradient(circle, rgba(0,0,0,0) 30%, rgba(0,0,0,0.6) 100%)',
                  pointerEvents: 'none'
                }}
              />

              <div 
                style={{
                  position: 'absolute',
                  bottom: '24px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'rgba(10,9,7,0.85)',
                  backdropFilter: 'blur(8px)',
                  color: '#fff',
                  padding: '10px 20px',
                  borderRadius: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  boxShadow: 'var(--shadow-lg)',
                  border: '1px solid var(--border-gold)'
                }}
              >
                <Eye size={14} color="var(--accent-gold)" /> Drag inside window to sweep panorama
              </div>

              {/* Clickable hotspot */}
              <div 
                className="pulse-hotspot"
                onClick={() => handle360NodeSwitch(active360Node === 'Ballroom' ? 'Courtyard' : 'Lakeside')}
                style={{
                  position: 'absolute',
                  top: '40%',
                  right: '30%',
                  cursor: 'pointer',
                  background: '#ffffff',
                  color: '#0a0907',
                  padding: '8px 12px',
                  borderRadius: '20px',
                  boxShadow: 'var(--shadow-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  border: '1px solid var(--accent-gold)'
                }}
              >
                <Eye size={12} /> Enter {active360Node === 'Ballroom' ? 'Courtyard' : 'Lakeside'}
              </div>
            </div>
          </div>

          {/* REAL-TIME SLOT BOOKING CALENDAR */}
          <div style={{ background: '#12100d', padding: '32px', borderRadius: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#ffffff', margin: 0 }}>
                Real-Time <span>Slot Booking Calendar</span>
              </h3>
              <span style={{ fontSize: '0.75rem', color: '#f59e0b', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', padding: '4px 12px', borderRadius: '30px', fontWeight: 700 }}>
                {activeVenue.slotsLeft}
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
              Dates represent locks for <span style={{ fontWeight: 700, color: '#fff' }}>December 2025</span> (Peak Wedding Muhurtham Season). 20th and 21st are super peak surge dates.
            </p>

            {/* Grid Layout representing Month */}
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: '12px',
                marginBottom: '32px'
              }}
            >
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div key={d} style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', padding: '4px 0' }}>
                  {d}
                </div>
              ))}

              <div style={{ opacity: 0.1, padding: '16px' }}>30</div>

              {Array.from({ length: 28 }, (_, i) => {
                const dayNum = i + 1;
                // mock booking state
                // 3, 14, 22 are booked out
                const isBookedOut = [3, 14, 22].includes(dayNum);
                // 20, 21 are peak surge
                const isPeakSurge = [20, 21].includes(dayNum);
                // 6, 18 are partially reserved
                const isPartiallyReserved = [6, 18].includes(dayNum);
                const isSelected = selectedDate === dayNum;

                return (
                  <div
                    key={dayNum}
                    onClick={() => { if (!isBookedOut) setSelectedDate(dayNum); }}
                    style={{
                      padding: '12px',
                      borderRadius: '12px',
                      border: '1px solid',
                      borderColor: isSelected 
                        ? 'var(--accent-gold)' 
                        : isPeakSurge 
                          ? 'rgba(197, 155, 39, 0.4)' 
                          : 'rgba(255,255,255,0.04)',
                      background: isSelected 
                        ? 'var(--gold-gradient)' 
                        : isBookedOut 
                          ? 'rgba(239, 68, 68, 0.03)' 
                          : isPartiallyReserved 
                            ? 'rgba(245, 158, 11, 0.04)' 
                            : 'rgba(255, 255, 255, 0.01)',
                      color: isSelected 
                        ? '#0a0907' 
                        : isBookedOut 
                          ? 'var(--text-muted)' 
                          : '#ffffff',
                      cursor: isBookedOut ? 'not-allowed' : 'pointer',
                      position: 'relative',
                      transition: 'var(--transition-fast)',
                      opacity: isBookedOut ? 0.3 : 1
                    }}
                    className={`calendar-cell ${isSelected ? 'active' : ''}`}
                  >
                    <span style={{ fontWeight: 700, fontSize: '1rem', display: 'block' }}>{dayNum}</span>
                    
                    {isPeakSurge && !isSelected && (
                      <span style={{ fontSize: '0.55rem', display: 'block', color: 'var(--accent-gold)', fontWeight: 800 }}>SURGE</span>
                    )}
                    {isPartiallyReserved && !isSelected && (
                      <span style={{ fontSize: '0.55rem', display: 'block', color: '#f59e0b', fontWeight: 800 }}>PARTIAL</span>
                    )}
                    {isBookedOut && (
                      <span style={{ fontSize: '0.55rem', display: 'block', color: '#ef4444', fontWeight: 800 }}>SOLD</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Slot selector Morning / Evening / Full Day */}
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-gold)', marginBottom: '12px', letterSpacing: '0.05em' }}>
              CHOOSE CELEBRATION HOUR SEGMENT
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
              {[
                { name: 'Morning', hours: '8:00 AM - 3:00 PM', priceMod: '60% Tariff' },
                { name: 'Evening', hours: '5:00 PM - 11:30 PM', priceMod: '80% Tariff' },
                { name: 'Full Day', hours: '24 Hours Luxury Lock', priceMod: 'Standard Tariff' }
              ].map(slot => (
                <div
                  key={slot.name}
                  onClick={() => setSelectedSlot(slot.name)}
                  style={{
                    padding: '16px',
                    borderRadius: '16px',
                    border: '2px solid',
                    borderColor: selectedSlot === slot.name ? 'var(--accent-gold)' : 'rgba(255,255,255,0.06)',
                    background: selectedSlot === slot.name ? 'var(--accent-gold-light)' : 'rgba(255,255,255,0.01)',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)',
                    textAlign: 'center'
                  }}
                >
                  <span style={{ display: 'block', fontWeight: 700, fontSize: '1rem', color: '#ffffff' }}>{slot.name}</span>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', margin: '4px 0' }}>{slot.hours}</span>
                  <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--accent-gold)', fontWeight: 700 }}>{slot.priceMod}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AUTHENTIC LOCAL CUSTOMER REVIEWS */}
          <div style={{ background: '#12100d', padding: '32px', borderRadius: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#ffffff', marginBottom: '24px' }}>
              Verified <span>Couple Testimonials</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {activeVenue.detailedReviews.map((rev, i) => (
                <div 
                  key={i} 
                  style={{ 
                    padding: '24px', 
                    borderRadius: '16px', 
                    background: 'rgba(255,255,255,0.01)', 
                    border: '1px solid rgba(255,255,255,0.03)',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div>
                      <h5 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#ffffff', margin: 0 }}>{rev.couple}</h5>
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', fontWeight: 600 }}>{rev.weddingType}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2px', background: 'rgba(255,255,255,0.03)', padding: '4px 8px', borderRadius: '6px' }}>
                      <Star size={12} fill="var(--accent-gold)" color="var(--accent-gold)" />
                      <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{rev.rating}</span>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-gray)', lineHeight: '1.6', fontStyle: 'italic', margin: 0 }}>
                    "{rev.text}"
                  </p>
                  <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '12px', textAlign: 'right' }}>
                    {rev.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <aside 
          className="glass-panel"
          style={{
            position: 'sticky',
            top: '110px',
            padding: '36px 30px',
            borderRadius: '24px',
            background: 'linear-gradient(to bottom, #12100d, #0d0c0a)',
            border: '1px solid var(--border-gold)',
            boxShadow: 'var(--shadow-gold)',
            textAlign: 'left'
          }}
        >
          {isBooked ? (
            <div style={{ textAlign: 'center', padding: '24px 0' }} className="animate-fade-in">
              <div 
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'var(--accent-gold-light)',
                  color: 'var(--accent-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                  boxShadow: 'var(--shadow-gold)',
                  border: '1px solid var(--accent-gold)'
                }}
              >
                <CircleCheck size={40} />
              </div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#ffffff', marginBottom: '8px' }}>
                Estates Secured, Sir!
              </h4>
              <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '24px' }}>
                A digital concierge has locked your reservation for <span style={{ fontWeight: 700, color: '#fff' }}>Dec {selectedDate}, 2025 ({selectedSlot})</span>. Direct contract templates synchronized via CRM have been dispatched to your email, Sir.
              </p>
              <button 
                className="btn-gold" 
                onClick={() => { setIsBooked(false); setView('listing'); }}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Return to Search
              </button>
            </div>
          ) : (
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', textTransform: 'uppercase' }}>CRM DIRECT CALENDAR LOCK</span>
              
              {/* Surge alert tag */}
              {[20, 21].includes(selectedDate) && (
                <div style={{ margin: '12px 0 0', background: 'rgba(197, 155, 39, 0.08)', border: '1px solid rgba(197, 155, 39, 0.35)', padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', color: 'var(--accent-gold)', fontWeight: 600 }}>
                  ✦ Muhurtham Surge (1.2x factor applied)
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', margin: '16px 0 20px' }}>
                <span style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-sans)' }}>
                  {formatPrice(basePrice)}
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}> / Segment</span>
              </div>

              <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', marginBottom: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Locked Date:</span>
                  <span style={{ fontWeight: 700, color: '#fff' }}>Dec {selectedDate}, 2025</span>
                </div>
                <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Segment:</span>
                  <span style={{ fontWeight: 700, color: '#fff' }}>{selectedSlot}</span>
                </div>
              </div>

              {/* Guest Slider */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px', fontWeight: 600 }}>
                  <span style={{ color: 'var(--text-gray)' }}>EXPECTED GUEST COUNT</span>
                  <span style={{ color: 'var(--accent-gold)' }}>{guestCount} Guests</span>
                </div>
                <input 
                  type="range"
                  min="100"
                  max={activeVenue.capacity}
                  step="50"
                  value={guestCount}
                  onChange={(e) => setGuestCount(parseInt(e.target.value))}
                  style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--accent-gold)' }}
                />
              </div>

              {/* Pricing Breakdowns */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-gray)' }}>
                  <span>Base Day Rental ({selectedSlot}):</span>
                  <span>{formatPrice(basePrice)}</span>
                </div>
                <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-gray)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>Royal Cleaning Fee: <Info size={12} color="var(--text-muted)" /></span>
                  <span>{formatPrice(cleaningFee)}</span>
                </div>
                <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-gray)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>Refundable Security Deposit: <Info size={12} color="var(--text-muted)" /></span>
                  <span>{formatPrice(securityDeposit)}</span>
                </div>
                <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-gray)' }}>
                  <span>CGST + SGST Taxes (18%):</span>
                  <span>{formatPrice(taxes)}</span>
                </div>
              </div>

              {/* Grand Total */}
              <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '32px' }}>
                <span style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff' }}>GRAND TARIFF:</span>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
                    {formatPrice(totalTariff)}
                  </span>
                  <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>Escrow direct lock locked</span>
                </div>
              </div>

              {/* Booking CTA */}
              <button 
                onClick={handleBookingSubmit}
                disabled={isBookingLoading}
                className="btn-gold"
                style={{
                  width: '100%',
                  height: '52px',
                  justifyContent: 'center',
                  fontSize: '0.95rem',
                  letterSpacing: '0.1em',
                  borderRadius: '16px'
                }}
              >
                {isBookingLoading ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <RefreshCw className="animate-spin" size={16} /> SECURING ESCROW...
                  </span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Lock size={16} /> LOCK PALACE NOW
                  </span>
                )}
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '16px' }}>
                <ShieldCheck size={14} color="#10b981" /> Direct booking secured with broker-free escrow guarantees.
              </div>
            </div>
          )}
        </aside>
      </section>

      {/* Embedded styles */}
      <style>{`
        .pulse-hotspot {
          animation: mapPinPulse 2s infinite ease-in-out;
        }
        @keyframes mapPinPulse {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(197, 155, 39, 0.7); }
          70% { transform: scale(1.05); box-shadow: 0 0 0 8px rgba(197, 155, 39, 0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(197, 155, 39, 0); }
        }
        .gallery-hover:hover {
          transform: scale(1.04);
        }
        .back-btn:hover {
          color: var(--accent-gold) !important;
          transform: translateX(-4px);
        }
        .video-mock-box:hover .video-overlay {
          background: rgba(0,0,0,0.2) !important;
        }
        .video-mock-box:hover .play-btn {
          transform: scale(1.1) rotate(360deg);
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 900px) {
          .details-grid-layout {
            grid-template-columns: 1fr !important;
          }
          aside {
            position: relative !important;
            top: 0 !important;
          }
          .luxury-gallery-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: 250px 150px !important;
          }
        }
      `}</style>
    </div>
  );
}
