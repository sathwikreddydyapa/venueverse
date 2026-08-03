import React, { useState } from 'react';
import { 
  TrendingUp, Calendar, Users, Star, Landmark, MessageSquare, 
  Settings, Award, Percent, Bell, Search, PlusCircle, Check,
  ChevronRight, ArrowUpRight, Send, User, ToggleLeft, ToggleRight
} from 'lucide-react';

export default function Dashboard({ venues }) {
  const [activeTab, setActiveTab] = useState('Overview'); // 'Overview', 'Manager', 'Messages', 'Offers'
  
  // Simulated stats
  const stats = [
    { label: 'Secure Revenue (May)', value: '₹38,42,000', change: '+14.6%', icon: <TrendingUp size={22} /> },
    { label: 'Locked Slots', value: '18 Slots', change: '+8.3%', icon: <Calendar size={22} /> },
    { label: 'Couple Rating', value: '4.92 / 5', change: '+0.4%', icon: <Star size={22} /> },
    { label: 'Profile Sweeps', value: '1,424 Views', change: '+22.1%', icon: <Users size={22} /> }
  ];

  // Messaging state
  const [messages, setMessages] = useState([
    { id: 1, couple: 'Radhika & Arjun', text: 'Sir, does the base catering tariff include live traditional dessert stations?', time: '10 mins ago', read: false },
    { id: 2, couple: 'Meera & Vikram', text: 'We would like to inspect the sound decibel thresholds for the outdoor lakeside lawn.', time: '2 hours ago', read: true },
    { id: 3, couple: 'Karan & Natasha', text: 'Escrow payment locked. Can you dispatch the bridal room keys a day early?', time: 'Yesterday', read: true }
  ]);
  const [selectedMsgId, setSelectedMsgId] = useState(1);
  const [replyText, setReplyText] = useState('');
  const [chatLog, setChatLog] = useState([
    { sender: 'Radhika & Arjun', text: 'Sir, does the base catering tariff include live traditional dessert stations?', time: '10:42 AM' },
    { sender: 'Owner', text: 'Greetings Radhika. Yes, our standard menu includes the live Jodhpur Jalebi and Rabdi counters at zero added charges.', time: '10:44 AM' },
    { sender: 'Radhika & Arjun', text: 'Splendid! Can we also add the dynamic gold lighting setups for the pool area?', time: '10:48 AM' }
  ]);

  // Venue management state
  const [managedVenues, setManagedVenues] = useState([
    { id: 1, name: 'The Leela Palace (Hyderabad)', price: 875000, status: 'Live', occupancy: '85%' },
    { id: 2, name: 'Taj Falaknuma Palace (Hyderabad)', price: 950000, status: 'Live', occupancy: '92%' },
    { id: 3, name: 'The Novotel Convention (Hyderabad)', price: 425000, status: 'Live', occupancy: '64%' }
  ]);

  // Flash Offers state
  const [offers, setOffers] = useState([
    { code: 'ROYAL10', discount: '10% OFF', slots: 'Weekday Slots Only', status: 'Active' },
    { code: 'NIZAM15', discount: '15% OFF', slots: 'Remaining Dec Morning slots', status: 'Draft' }
  ]);
  const [newOfferCode, setNewOfferCode] = useState('');
  const [newOfferDiscount, setNewOfferDiscount] = useState('10%');
  const [newOfferSlots, setNewOfferSlots] = useState('Weekday Slots');
  const [offerSuccess, setOfferSuccess] = useState(false);

  const handleSendMessage = () => {
    if (!replyText.trim()) return;
    setChatLog([...chatLog, { sender: 'Owner', text: replyText, time: 'Just now' }]);
    setReplyText('');
  };

  const handleAddOffer = (e) => {
    e.preventDefault();
    if (!newOfferCode) return;
    setOffers([...offers, { code: newOfferCode.toUpperCase(), discount: newOfferDiscount, slots: newOfferSlots, status: 'Active' }]);
    setNewOfferCode('');
    setOfferSuccess(true);
    setTimeout(() => setOfferSuccess(false), 2500);
  };

  const toggleVenueStatus = (id) => {
    setManagedVenues(managedVenues.map(v => {
      if (v.id === id) {
        return { ...v, status: v.status === 'Live' ? 'Muted' : 'Live' };
      }
      return v;
    }));
  };

  const updateVenuePrice = (id, newPrice) => {
    setManagedVenues(managedVenues.map(v => {
      if (v.id === id) {
        return { ...v, price: parseInt(newPrice) };
      }
      return v;
    }));
  };

  return (
    <div 
      className="dashboard-view main-content animate-fade-in"
      style={{
        display: 'grid',
        gridTemplateColumns: '260px 1fr',
        minHeight: 'calc(100vh - 80px)',
        background: '#0a0907'
      }}
      className="dashboard-grid"
    >
      {/* DEEP CHARCOAL SAAS SIDEBAR */}
      <aside 
        style={{
          background: '#0e0c09',
          color: '#ffffff',
          padding: '40px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '36px',
          borderRight: '1px solid rgba(197, 155, 39, 0.2)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Landmark size={24} color="#c59b27" />
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#fff', fontWeight: 700 }}>
            Partner<span style={{ color: 'var(--accent-gold)' }}>Portal</span>
          </span>
        </div>

        {/* Tab Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { name: 'Overview', icon: <TrendingUp size={18} /> },
            { name: 'Venue Manager', icon: <Landmark size={18} /> },
            { name: 'Messages', icon: <MessageSquare size={18} />, count: messages.filter(m => !m.read).length },
            { name: 'Offers & Deals', icon: <Percent size={18} /> }
          ].map(tab => (
            <div
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 16px',
                borderRadius: '12px',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '0.9rem',
                background: activeTab === tab.name ? 'var(--gold-gradient)' : 'transparent',
                color: activeTab === tab.name ? '#0a0907' : '#a0a0a0',
                transition: 'var(--transition-fast)'
              }}
              className="dashboard-tab"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {tab.icon}
                <span>{tab.name}</span>
              </div>
              {tab.count > 0 && (
                <span style={{ background: 'red', color: '#fff', fontSize: '0.7rem', padding: '2px 6px', borderRadius: '10px', fontWeight: 700 }}>
                  {tab.count}
                </span>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto', borderTop: '1px solid #1a1612', paddingTop: '24px', textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-gold-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-gold)' }}>
              <User size={18} />
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>Hyderabad Partner Desk</span>
              <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>ID: VV-Reddy-OWN</span>
            </div>
          </div>
        </div>
      </aside>

      {/* LIGHT CONTENT PANELS */}
      <main style={{ padding: '40px 4%', textAlign: 'left', overflowY: 'auto', background: 'var(--bg-pure)' }}>
        
        {/* UPPER HEADER BAR */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: '#ffffff', margin: 0 }}>
              Royal Dashboard
            </h2>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Welcome back, Sir. Monitoring Jubilee Hills, Falaknuma & Mindspace listings.</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px' }} />
              <input 
                type="text" 
                placeholder="Search bookings..."
                style={{
                  padding: '10px 16px 10px 36px',
                  borderRadius: '30px',
                  border: '1px solid var(--border-light)',
                  background: '#12100d',
                  outline: 'none',
                  fontSize: '0.85rem',
                  width: '220px',
                  color: '#fff'
                }}
              />
            </div>

            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#12100d', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', cursor: 'pointer' }}>
              <Bell size={16} color="#ffffff" />
              <span style={{ position: 'absolute', top: '10px', right: '10px', width: '8px', height: '8px', borderRadius: '50%', background: 'red' }}></span>
            </div>
          </div>
        </div>

        {/* ==================== TAB 1: OVERVIEW ==================== */}
        {activeTab === 'Overview' && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            
            {/* STATS MATRIX CARDS */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
              {stats.map((stat, i) => (
                <div 
                  key={i} 
                  style={{
                    background: '#12100d',
                    padding: '24px',
                    borderRadius: '20px',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid var(--border-light)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start'
                  }}
                >
                  <div>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.label}</span>
                    <span style={{ display: 'block', fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', marginTop: '8px', fontFamily: 'var(--font-sans)' }}>{stat.value}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 700, color: '#10b981', marginTop: '6px' }}>
                      {stat.change} growth
                    </span>
                  </div>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--accent-gold-light)', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', justifyCenter: 'center', justifyContent: 'center' }}>
                    {stat.icon}
                  </div>
                </div>
              ))}
            </div>

            {/* CHARTS AND BOOKINGS DUAL COLUMN */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '32px' }} className="dashboard-charts-row">
              
              {/* CUSTOM SVG GOLD REVENUE LINE CHART */}
              <div style={{ background: '#12100d', padding: '32px', borderRadius: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#ffffff', margin: 0 }}>
                    Monthly Revenue Analytics
                  </h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', fontWeight: 700, background: 'var(--accent-gold-light)', border: '1px solid rgba(197,155,39,0.2)', padding: '4px 12px', borderRadius: '20px' }}>
                    FY 2026 LOCKED ESCROW
                  </span>
                </div>

                {/* SVG Graph Drawing */}
                <div style={{ width: '100%', height: '240px', position: 'relative' }}>
                  <svg viewBox="0 0 500 200" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                    {/* Grid Lines */}
                    <line x1="0" y1="50" x2="500" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    <line x1="0" y1="100" x2="500" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    <line x1="0" y1="150" x2="500" y2="150" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    <line x1="0" y1="200" x2="500" y2="200" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />

                    {/* Gradient Area under chart path */}
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#c59b27" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#c59b27" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path 
                      d="M 10 170 Q 100 130 180 150 T 320 60 T 500 40 L 500 200 L 0 200 Z" 
                      fill="url(#chartGrad)" 
                    />

                    {/* Glowing gold line path */}
                    <path 
                      d="M 10 170 Q 100 130 180 150 T 320 60 T 500 40" 
                      fill="none" 
                      stroke="url(#goldGradLinear)" 
                      strokeWidth="3.5" 
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="goldGradLinear" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#AA7C11" />
                        <stop offset="50%" stopColor="#C59B27" />
                        <stop offset="100%" stopColor="#E6C564" />
                      </linearGradient>
                    </defs>

                    {/* Graph Markers */}
                    <circle cx="10" cy="170" r="5" fill="#c59b27" stroke="#0a0907" strokeWidth="1.5" />
                    <circle cx="110" cy="138" r="5" fill="#c59b27" stroke="#0a0907" strokeWidth="1.5" />
                    <circle cx="218" cy="130" r="5" fill="#c59b27" stroke="#0a0907" strokeWidth="1.5" />
                    <circle cx="320" cy="60" r="6" fill="#c59b27" stroke="#0a0907" strokeWidth="2" />
                    <circle cx="500" cy="40" r="6" fill="#10b981" stroke="#0a0907" strokeWidth="2" />
                  </svg>

                  {/* Horizontal labels */}
                  <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                    <span>Jan (12L)</span>
                    <span>Feb (18L)</span>
                    <span>Mar (22L)</span>
                    <span>Apr (32L)</span>
                    <span>May (38L)</span>
                  </div>
                </div>
              </div>

              {/* RECENT BOOKINGS ACTIVITY LIST */}
              <div style={{ background: '#12100d', padding: '32px', borderRadius: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#ffffff', marginBottom: '24px' }}>
                  Live Booking Stream
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { name: 'Karan Malhotra', date: 'Dec 20, 2025', slot: 'Full Day', price: '₹9,50,000', label: 'Taj Falaknuma' },
                    { name: 'Dr. Meera Patel', date: 'Dec 18, 2025', slot: 'Evening Slot', price: '₹7,00,000', label: 'Leela Palace' },
                    { name: 'Apoorva Singhal', date: 'Dec 12, 2025', slot: 'Morning Slot', price: '₹2,55,000', label: 'Novotel' }
                  ].map((bk, i) => (
                    <div 
                      key={i} 
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        background: 'rgba(255,255,255,0.01)',
                        border: '1px solid rgba(255,255,255,0.03)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div style={{ textAlign: 'left' }}>
                        <span style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#ffffff' }}>{bk.name}</span>
                        <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{bk.date} ● {bk.slot}</span>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-gold)' }}>{bk.price}</span>
                        <span style={{ display: 'inline-block', fontSize: '0.65rem', background: 'rgba(197,155,39,0.12)', color: 'var(--accent-gold)', padding: '2px 6px', borderRadius: '4px', fontWeight: 700, marginTop: '4px' }}>{bk.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 2: VENUE MANAGER ==================== */}
        {activeTab === 'Venue Manager' && (
          <div className="animate-fade-in" style={{ background: '#12100d', padding: '32px', borderRadius: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#ffffff', margin: 0 }}>
                Estate Listings Inventory
              </h4>
              <button 
                className="btn-gold" 
                onClick={() => alert("Sir, launching direct-listing Hyderabad wizard.")}
                style={{ fontSize: '0.75rem', padding: '10px 16px' }}
              >
                <PlusCircle size={14} /> Add New Palace
              </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.06)', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th style={{ padding: '12px 16px' }}>ESTATE NAME</th>
                  <th style={{ padding: '12px 16px' }}>BASE TARIFF / DAY</th>
                  <th style={{ padding: '12px 16px' }}>OCCUPANCY (DEC)</th>
                  <th style={{ padding: '12px 16px' }}>STATUS</th>
                  <th style={{ padding: '12px 16px' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {managedVenues.map(mv => (
                  <tr key={mv.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', fontSize: '0.9rem', color: 'var(--text-gray)' }}>
                    <td style={{ padding: '20px 16px', fontWeight: 700, color: '#fff' }}>{mv.name}</td>
                    <td style={{ padding: '20px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span>₹</span>
                        <input 
                          type="number"
                          value={mv.price}
                          onChange={(e) => updateVenuePrice(mv.id, e.target.value)}
                          style={{
                            width: '110px',
                            padding: '6px',
                            borderRadius: '6px',
                            border: '1px solid rgba(255,255,255,0.1)',
                            background: '#0a0907',
                            fontWeight: 700,
                            color: '#fff'
                          }}
                        />
                      </div>
                    </td>
                    <td style={{ padding: '20px 16px', fontWeight: 600, color: 'var(--accent-gold)' }}>{mv.occupancy}</td>
                    <td style={{ padding: '20px 16px' }}>
                      <span 
                        style={{ 
                          display: 'inline-block',
                          fontSize: '0.75rem',
                          background: mv.status === 'Live' ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.05)',
                          color: mv.status === 'Live' ? '#10b981' : 'var(--text-muted)',
                          padding: '4px 10px',
                          borderRadius: '20px',
                          fontWeight: 700
                        }}
                      >
                        {mv.status}
                      </span>
                    </td>
                    <td style={{ padding: '20px 16px' }}>
                      <button 
                        onClick={() => toggleVenueStatus(mv.id)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          color: 'var(--accent-gold)'
                        }}
                      >
                        {mv.status === 'Live' ? <ToggleRight size={28} /> : <ToggleLeft size={28} color="#888" />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ==================== TAB 3: MESSAGES ==================== */}
        {activeTab === 'Messages' && (
          <div 
            className="animate-fade-in"
            style={{
              display: 'grid',
              gridTemplateColumns: '320px 1fr',
              gap: '24px',
              height: '520px',
              background: '#12100d',
              borderRadius: '24px',
              border: '1px solid var(--border-light)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-sm)'
            }}
            className="dashboard-messages-grid"
          >
            {/* Inbox sidebar */}
            <div style={{ borderRight: '1px solid rgba(255,255,255,0.06)', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.06)', fontWeight: 700, color: '#fff' }}>
                Couple Inquiries ({messages.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {messages.map(msg => (
                  <div
                    key={msg.id}
                    onClick={() => {
                      setSelectedMsgId(msg.id);
                      setChatLog([
                        { sender: msg.couple, text: msg.text, time: '10:42 AM' }
                      ]);
                      setMessages(messages.map(m => m.id === msg.id ? { ...m, read: true } : m));
                    }}
                    style={{
                      padding: '20px',
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                      cursor: 'pointer',
                      background: selectedMsgId === msg.id ? 'var(--accent-gold-light)' : '#12100d',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontWeight: 700, color: '#ffffff' }}>{msg.couple}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{msg.time}</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', margin: 0 }}>
                      {msg.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Box area */}
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#0a0907' }}>
              {/* Chat header */}
              <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.06)', fontWeight: 700, textAlign: 'left', background: '#12100d', color: '#fff' }}>
                Direct Concierge Desk: Chat with {messages.find(m => m.id === selectedMsgId)?.couple}
              </div>

              {/* Chat Logs */}
              <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {chatLog.map((chat, idx) => {
                  const isOwner = chat.sender === 'Owner';
                  return (
                    <div 
                      key={idx}
                      style={{
                        alignSelf: isOwner ? 'flex-end' : 'flex-start',
                        maxWidth: '70%',
                        background: isOwner ? 'var(--gold-gradient)' : '#12100d',
                        color: isOwner ? '#0a0907' : 'var(--text-gray)',
                        padding: '12px 18px',
                        borderRadius: '16px',
                        textAlign: 'left',
                        boxShadow: 'var(--shadow-sm)',
                        border: isOwner ? 'none' : '1px solid rgba(255,255,255,0.03)'
                      }}
                    >
                      <span style={{ display: 'block', fontSize: '0.65rem', color: isOwner ? '#222' : 'var(--text-muted)', marginBottom: '4px', fontWeight: 700 }}>
                        {chat.sender}
                      </span>
                      <p style={{ fontSize: '0.9rem', margin: 0 }}>{chat.text}</p>
                      <span style={{ display: 'block', fontSize: '0.6rem', color: isOwner ? '#333' : 'var(--text-muted)', textAlign: 'right', marginTop: '4px' }}>
                        {chat.time}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Chat Input panel */}
              <div style={{ padding: '20px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '12px', background: '#12100d' }}>
                <input 
                  type="text" 
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Draft direct reply to couple..."
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                  style={{
                    flex: 1,
                    padding: '12px 16px',
                    borderRadius: '30px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    background: '#0a0907',
                    outline: 'none',
                    fontSize: '0.9rem',
                    color: '#fff'
                  }}
                />
                <button 
                  onClick={handleSendMessage}
                  style={{
                    width: '48px', height: '48px',
                    borderRadius: '50%',
                    background: 'var(--gold-gradient)',
                    color: '#0a0907',
                    border: 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 4: OFFERS ==================== */}
        {activeTab === 'Offers & Deals' && (
          <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '32px' }} className="dashboard-offers-row">
            
            {/* ACTIVE OFFERS DECK */}
            <div style={{ background: '#12100d', padding: '32px', borderRadius: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: '#ffffff', marginBottom: '24px' }}>
                Active Flash Campaign Coupons
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {offers.map((off, i) => (
                  <div 
                    key={i} 
                    style={{
                      padding: '20px',
                      borderRadius: '16px',
                      background: 'rgba(255,255,255,0.01)',
                      border: '1px solid var(--accent-gold)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div>
                      <span 
                        style={{ 
                          fontFamily: 'var(--font-sans)', 
                          fontSize: '1.2rem', 
                          fontWeight: 800, 
                          color: 'var(--accent-gold)',
                          background: '#0a0907',
                          padding: '4px 12px',
                          borderRadius: '8px',
                          border: '1px dashed var(--accent-gold)'
                        }}
                      >
                        {off.code}
                      </span>
                      <span style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#ffffff', marginTop: '8px' }}>{off.discount} Off</span>
                      <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Applies to: {off.slots}</span>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <span style={{ display: 'inline-block', fontSize: '0.7rem', background: off.status === 'Active' ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.05)', color: off.status === 'Active' ? '#10b981' : 'var(--text-muted)', padding: '4px 10px', borderRadius: '20px', fontWeight: 700 }}>
                        {off.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CREATE CAMPAIGN WIZARD */}
            <div style={{ background: '#12100d', padding: '32px', borderRadius: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: '#ffffff', marginBottom: '20px' }}>
                Draft New Flash Discount
              </h4>

              {offerSuccess && (
                <div style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981', padding: '12px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(16,185,129,0.2)' }}>
                  <Check size={16} /> Campaign Dispatched, Sir! Verified coupons locked and deployed.
                </div>
              )}

              <form onSubmit={handleAddOffer} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-gold)', marginBottom: '6px' }}>COUPON CODE</label>
                  <input 
                    type="text" 
                    placeholder="e.g. NIZAM30" 
                    value={newOfferCode}
                    onChange={(e) => setNewOfferCode(e.target.value)}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#0a0907', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-gold)', marginBottom: '6px' }}>DISCOUNT METRIC</label>
                  <select 
                    value={newOfferDiscount}
                    onChange={(e) => setNewOfferDiscount(e.target.value)}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#0a0907', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', outline: 'none' }}
                  >
                    <option value="10% OFF">10% Off Base Tariff</option>
                    <option value="15% OFF">15% Off Base Tariff</option>
                    <option value="20% OFF">20% Off Base Tariff</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-gold)', marginBottom: '6px' }}>SLOT RESTRICTIONS</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Dec Weekday Morning Slots" 
                    value={newOfferSlots}
                    onChange={(e) => setNewOfferSlots(e.target.value)}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#0a0907', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', outline: 'none' }}
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn-gold" 
                  style={{ width: '100%', justifyContent: 'center', marginTop: '12px', borderRadius: '12px' }}
                >
                  Deploy Campaign
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      <style>{`
        @media (max-width: 992px) {
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
          aside {
            flex-direction: row !important;
            justify-content: space-between !important;
            padding: 20px !important;
          }
          .dashboard-tab span {
            display: none !important;
          }
          .dashboard-charts-row, .dashboard-offers-row, .dashboard-messages-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
