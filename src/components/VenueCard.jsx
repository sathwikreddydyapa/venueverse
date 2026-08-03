import React, { useState } from 'react';
import { Star, Heart, MapPin, Users, Utensils, ShieldCheck, ArrowRight, Eye, RefreshCw, AlertTriangle } from 'lucide-react';

export default function VenueCard({ venue, onSelect, onToggleCompare, isCompared }) {
  const [isSaved, setIsSaved] = useState(false);

  // Formatting price to Indian standards (e.g. Lakhs)
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div 
      className="venue-card-wrapper animate-slide-up"
      style={{
        background: 'linear-gradient(135deg, #181410 0%, #0e0c09 100%)',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-md)',
        transition: 'var(--transition-smooth)',
        border: '1px solid rgba(197, 155, 39, 0.22)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      {/* Visual Header */}
      <div 
        style={{
          height: '210px',
          overflow: 'hidden',
          position: 'relative',
          cursor: 'pointer'
        }}
        onClick={() => onSelect(venue)}
      >
        <img 
          src={venue.image} 
          alt={venue.name}
          className="venue-card-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)'
          }}
        />
        {/* Cinematic Overlay gradient */}
        <div 
          style={{
            position: 'absolute',
            bottom: 0, left: 0, right: 0,
            height: '60%',
            background: 'linear-gradient(to top, rgba(10,9,7,0.8) 0%, rgba(10,9,7,0) 100%)',
            pointerEvents: 'none'
          }}
        />

        {/* Dynamic platform overlay ribbons */}
        <span 
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            background: 'var(--accent-gold)',
            color: '#0a0907',
            padding: '5px 12px',
            borderRadius: '4px',
            fontSize: '0.65rem',
            fontWeight: 800,
            letterSpacing: '0.1em',
            boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
            textTransform: 'uppercase',
            zIndex: 3
          }}
        >
          TRENDING IN HYDERABAD
        </span>

        {/* Save button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsSaved(!isSaved);
          }}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'rgba(10, 9, 7, 0.72)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
            transition: 'var(--transition-fast)',
            color: isSaved ? 'var(--accent-gold)' : '#ffffff',
            zIndex: 3
          }}
          className="card-save-btn"
        >
          <Heart 
            size={16} 
            fill={isSaved ? 'var(--accent-gold)' : 'none'} 
            color={isSaved ? 'var(--accent-gold)' : '#ffffff'} 
          />
        </button>

        {/* Live Active platform signal tag (bottom floating) */}
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            left: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(10, 9, 7, 0.8)',
            backdropFilter: 'blur(8px)',
            color: '#ffffff',
            padding: '4px 10px',
            borderRadius: '6px',
            fontSize: '0.7rem',
            fontWeight: 700,
            border: '1px solid rgba(197, 155, 39, 0.25)',
            zIndex: 3
          }}
        >
          <Eye size={12} color="var(--accent-gold)" />
          <span>{venue.viewers} users viewing now</span>
        </div>
      </div>

      {/* Info Body */}
      <div 
        style={{
          padding: '20px 24px 24px',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          textAlign: 'left'
        }}
      >
        {/* Title and Ratings */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' }}>
          <h4 
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.4rem',
              color: '#ffffff',
              cursor: 'pointer',
              lineHeight: 1.25,
              fontWeight: 600
            }}
            onClick={() => onSelect(venue)}
          >
            {venue.name}
          </h4>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(255,255,255,0.03)', padding: '2px 6px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.05)', fontSize: '0.75rem', fontWeight: 700, color: '#fff', flexShrink: 0 }}>
            <Star size={12} fill="var(--accent-gold)" color="var(--accent-gold)" />
            <span>{venue.rating}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>({venue.reviewsCount})</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '16px' }}>
          <MapPin size={12} color="var(--accent-gold)" />
          <span>{venue.location}, Hyderabad</span>
        </div>

        {/* EXTREMELY REALISTIC OPERATION METADATA */}
        <div 
          style={{
            background: 'rgba(255,255,255,0.01)',
            border: '1px solid rgba(197, 155, 39, 0.1)',
            borderRadius: '12px',
            padding: '12px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            fontSize: '0.75rem',
            color: 'var(--text-gray)',
            marginBottom: '16px'
          }}
        >
          <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-muted)' }}>Catering Tariff:</span>
            <span style={{ fontWeight: 600 }}>{venue.catering}</span>
          </div>
          <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-muted)' }}>Metro Access:</span>
            <span style={{ fontWeight: 600 }}>{venue.metroDistance.split('from')[0]}</span>
          </div>
          <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-muted)' }}>DG Backup:</span>
            <span style={{ fontWeight: 600 }}>100% DG Protected</span>
          </div>
        </div>

        {/* Live Slot Status Warning */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', color: '#f59e0b', fontWeight: 700, marginBottom: '20px' }}>
          <AlertTriangle size={12} />
          <span>{venue.slotsLeft}</span>
          <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>● {venue.lastBooked.split('for')[0]}</span>
        </div>

        {/* Pricing & Details CTA */}
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '16px' }}>
          <div>
            <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.05em' }}>BASE DAILY TARIFF</span>
            <span 
              style={{
                fontSize: '1.25rem',
                fontWeight: 800,
                color: '#ffffff',
                fontFamily: 'var(--font-sans)',
                display: 'block',
                marginTop: '2px'
              }}
            >
              {formatPrice(venue.price)}
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 400 }}> / Day</span>
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <button 
              className="btn-outline-gold card-details-btn"
              onClick={() => onSelect(venue)}
              style={{
                background: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#ffffff',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: '0.7rem',
                padding: '6px 14px',
                borderRadius: '30px',
                cursor: 'pointer',
                letterSpacing: '0.05em',
                transition: 'var(--transition-fast)'
              }}
            >
              VIEW DETAILS
            </button>

            {/* Compare Checkbox */}
            <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <input 
                type="checkbox"
                checked={isCompared}
                onChange={() => onToggleCompare(venue)}
                style={{
                  accentColor: 'var(--accent-gold)',
                  cursor: 'pointer'
                }}
              />
              Compare
            </label>
          </div>
        </div>
      </div>

      <style>{`
        .venue-card-wrapper {
          transform-style: preserve-3d !important;
          transition: transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.5s ease, border-color 0.3s ease !important;
        }
        .venue-card-wrapper:hover {
          transform: translateY(-8px) rotateX(2deg) rotateY(-1deg) !important;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.9), 0 5px 20px rgba(197, 155, 39, 0.15) !important;
          border-color: var(--accent-gold) !important;
        }
        .venue-card-wrapper:hover .venue-card-img {
          transform: scale(1.08);
        }
        .card-save-btn:hover {
          transform: scale(1.1);
          background: rgba(10, 9, 7, 0.9) !important;
          border-color: var(--accent-gold) !important;
        }
        .card-details-btn:hover {
          background: var(--gold-gradient) !important;
          color: #0a0907 !important;
          border-color: transparent !important;
        }
      `}</style>
    </div>
  );
}
