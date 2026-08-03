import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './views/Home';
import Listing from './views/Listing';
import Details from './views/Details';
import Dashboard from './views/Dashboard';

// Unified Hyper-Realistic Hyderabad Startup Database
const VENUES_DATABASE = [
  {
    id: 1,
    name: "The Leela Palace",
    type: "Palace",
    city: "Hyderabad",
    location: "Jubilee Hills",
    metroDistance: "1.8 km from Jubilee Hills Checkpost Metro",
    price: 875000,
    rating: 4.9,
    reviewsCount: 128,
    capacity: 2000, // matches 800 - 2000 Guests
    parking: "450 Cars (Dedicated Valet Parking)",
    catering: "Veg & Non-Veg (Approved panel caterers only)",
    bridalSuites: "2 Grand Royal Royal Suites (Included)",
    backup: "100% Central DG Backup (500 kVA with Auto-Changeover)",
    acType: "Central Chilled Water AC System",
    available: true,
    viewers: 14,
    lastBooked: "Booked 4 hours ago for Dec 18 Sangeet",
    slotsLeft: "Only 2 slots remaining for Dec",
    crmSync: "Live synced with Leela CRM",
    surgeFactor: 1.2,
    image: "https://images.unsplash.com/photo-1598977123418-45f04b61522e?q=80&w=800",
    specs: ["AC", "Indoor", "Outdoor", "5 Star", "Valet Parking", "Metro-Adjacent"],
    detailedReviews: [
      {
        couple: "Radhika & Arjun Singhal",
        weddingType: "Royal Rajasthani Sangeet & Pheras",
        text: "We booked the lawns at Leela Palace for our daughter's wedding. The dedicated bridal suites were massive and very comfortable for the heavy heavy lehengas. Special thanks to the valet team—they managed 400+ cars from our Secunderabad guests flawlessly without any choke points on the main road.",
        rating: 5.0,
        date: "2 weeks ago"
      },
      {
        couple: "Pranav & Ananya Reddy",
        weddingType: "Grand Telugu Wedding",
        text: "The central chilled water AC system worked perfectly even with 1800 guests inside the main ballroom. It's just 5 minutes from the Jubilee metro which was very convenient for our cousins coming from Hitec City.",
        rating: 4.8,
        date: "1 month ago"
      }
    ]
  },
  {
    id: 2,
    name: "Taj Falaknuma Palace",
    type: "Heritage",
    city: "Hyderabad",
    location: "Falaknuma",
    metroDistance: "4.2 km from MGBS Metro Station",
    price: 950000,
    rating: 4.8,
    reviewsCount: 95,
    capacity: 1500, // matches 500 - 1500 Guests
    parking: "300 Cars (Royal Buggy Ride from main gate)",
    catering: "Royal Hyderabadi Veg & Non-Veg (In-house Nizam Chef only)",
    bridalSuites: "1 Nizam Signature Suite (Complimentary Suite Included)",
    backup: "100% DG Backup with zero switchover lag",
    acType: "Central VRV AC Systems in all indoor Darbars",
    available: true,
    viewers: 9,
    lastBooked: "Booked 2 hours ago for Dec 20 Reception",
    slotsLeft: "Only 1 weekend slot remaining in Dec",
    crmSync: "Live synced with Taj Group CRM",
    surgeFactor: 1.3,
    image: "https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?q=80&w=800",
    specs: ["AC", "Indoor", "Outdoor", "Heritage", "Royal Buggy"],
    detailedReviews: [
      {
        couple: "Karthik & Sindhu Rao",
        weddingType: "Traditional South Indian Wedding",
        text: "Getting married at Falaknuma was a dream come true. The buggy ride from the parking gate set the royal mood. The biryani served by the in-house chefs was incredibly authentic, exactly like traditional Nizami standard. Truly zero brokers hassle through VenueVerse.",
        rating: 5.0,
        date: "3 weeks ago"
      }
    ]
  },
  {
    id: 3,
    name: "Novotel Convention",
    type: "Convention",
    city: "Hyderabad",
    location: "Hi-Tech City",
    metroDistance: "1.1 km from Hitec City Metro",
    price: 425000,
    rating: 4.7,
    reviewsCount: 78,
    capacity: 800, // matches 300 - 800 Guests
    parking: "800 Cars (Large Multi-level Parking Deck)",
    catering: "Veg & Non-Veg (Novotel Signature Catering)",
    bridalSuites: "2 Modern Executive Changing Rooms",
    backup: "100% Industrial DG Backup (1000 kVA Grid Backup)",
    acType: "Central High-Velocity HVAC System",
    available: true,
    viewers: 19,
    lastBooked: "Booked 6 hours ago for Dec 12 Corporate Dinner",
    slotsLeft: "5 weekday slots remaining",
    crmSync: "Live synced with Accor CRM",
    surgeFactor: 1.0,
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800",
    specs: ["AC", "Indoor", "Modern Setup", "Convention", "Multi-level Parking"],
    detailedReviews: [
      {
        couple: "Sandeep & Divya Verma",
        weddingType: "Modern Fusion Reception",
        text: "Extremely spacious convention hall! The multi-level parking deck easily accommodated all our guests. Located right next to the Hitec City IT corridor which made it easy for all our corporate colleagues to arrive directly after work.",
        rating: 4.6,
        date: "2 months ago"
      }
    ]
  },
  {
    id: 4,
    name: "The Westin Hyderabad",
    type: "Luxury",
    city: "Hyderabad",
    location: "Mindspace",
    metroDistance: "0.6 km from Raidurg Metro",
    price: 580000,
    rating: 4.8,
    reviewsCount: 114,
    capacity: 1200, // matches 400 - 1200 Guests
    parking: "500 Cars (Dedicated Corporate Valet)",
    catering: "Veg & Non-Veg (Westin Culinary Gourmet Panel)",
    bridalSuites: "2 Luxury Makeup Rooms + 1 Presidential Suite",
    backup: "100% Auto-start Power Backup System",
    acType: "Central Dual-VRV Air Conditioning",
    available: true,
    viewers: 12,
    lastBooked: "Booked 1 hour ago for Dec 15 Sangeet",
    slotsLeft: "Only 1 Saturday slot remaining in Dec",
    crmSync: "Live synced with Marriott Bonvoy CRM",
    surgeFactor: 1.15,
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=800",
    specs: ["AC", "Outdoor", "Lawn", "Poolside View", "Metro-Adjacent"],
    detailedReviews: [
      {
        couple: "Harish & Sneha Gupta",
        weddingType: "Sundowner Poolside Sangeet",
        text: "The poolside lawn at the Westin was perfect for our sunset sangeet. The Marriott culinary panel customized our live chaat counters and traditional dessert counters beautifully. Plus, the Raidurg metro station is just a short walk away.",
        rating: 4.9,
        date: "1 month ago"
      }
    ]
  },
  {
    id: 5,
    name: "Aura Forest Pavilion",
    type: "Lawn",
    city: "Hyderabad",
    location: "Gachibowli",
    metroDistance: "3.5 km from Gachibowli Metro Station",
    price: 180000,
    rating: 4.6,
    reviewsCount: 73,
    capacity: 400,
    parking: "150 Cars (Lawn Side Parking)",
    catering: "Veg Only (Strictly Vegetarian In-House Kitchen)",
    bridalSuites: "1 Eco Bridal Changing Room",
    backup: "100% DG Backup with standard 10s switchover",
    acType: "Natural Ventilation + Volumetric Cooler Ducts",
    available: true,
    viewers: 5,
    lastBooked: "Booked 1 day ago for Dec 05 Mehendi",
    slotsLeft: "4 weekend slots available",
    crmSync: "Synced with Aura Eco Operations",
    surgeFactor: 0.95,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800",
    specs: ["Non-AC", "Outdoor", "Eco Staged", "Veg Only"],
    detailedReviews: [
      {
        couple: "Ramesh & Padmaja",
        weddingType: "Traditional Green Mehendi",
        text: "A beautiful serene escape right near Gachibowli! Strictly vegetarian, which our parents loved. The volumetric air cooler ducts kept the pavilion pleasant even during the afternoon sangeet.",
        rating: 4.7,
        date: "3 weeks ago"
      }
    ]
  },
  {
    id: 6,
    name: "The Imperial Glass House",
    type: "Ballroom",
    city: "Hyderabad",
    location: "Begumpet",
    metroDistance: "0.8 km from Prakash Nagar Metro",
    price: 310000,
    rating: 4.9,
    reviewsCount: 110,
    capacity: 1000,
    parking: "250 Cars (Basement Parking + Valet)",
    catering: "Veg & Non-Veg (External Caterers Allowed)",
    bridalSuites: "2 Modern Glass Changing Rooms",
    backup: "100% DG Backup with seamless transfer switches",
    acType: "Central Variable Refrigerant Flow AC System",
    available: false,
    viewers: 7,
    lastBooked: "Booked 3 days ago for Dec 22 Corporate Dinner",
    slotsLeft: "Fully Booked for Dec Weekends",
    crmSync: "Live synced with Imperial CRM",
    surgeFactor: 1.1,
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800",
    specs: ["AC", "Indoor", "Glass Walls", "Basement Parking"],
    detailedReviews: [
      {
        couple: "Nikhil & Shruti Malhotra",
        weddingType: "Chic Indoor Cocktail Night",
        text: "The Begumpet Glass House is absolutely stunning at night under direct gold spotlights. Prakash Nagar metro is extremely close, allowing all our guest circles to commute safely without any late night Hyderabad traffic stress.",
        rating: 4.9,
        date: "1 month ago"
      }
    ]
  }
];

export default function App() {
  const [activeView, setView] = useState('home'); // 'home', 'listing', 'details', 'dashboard'
  const [selectedVenue, setSelectedVenue] = useState(null);
  
  // Shared search params filled initially by homepage hero search
  const [searchParams, setSearchParams] = useState({
    city: 'Hyderabad',
    eventType: 'All',
    date: '2025-12-15',
    guests: 300
  });

  return (
    <div className="app-container">
      {/* NAVBAR */}
      <Navbar activeView={activeView} setView={setView} />

      {/* BODY VIEW SWITCH */}
      <div className="main-content">
        {activeView === 'home' && (
          <Home 
            venues={VENUES_DATABASE} 
            setView={setView} 
            setSelectedVenue={setSelectedVenue}
            setSearchParams={setSearchParams}
          />
        )}
        {activeView === 'listing' && (
          <Listing 
            venues={VENUES_DATABASE} 
            setView={setView} 
            setSelectedVenue={setSelectedVenue}
            searchParams={searchParams}
            setSearchParams={setSearchParams}
          />
        )}
        {activeView === 'details' && (
          <Details 
            venue={selectedVenue} 
            venues={VENUES_DATABASE}
            setView={setView} 
            setSelectedVenue={setSelectedVenue}
          />
        )}
        {activeView === 'dashboard' && (
          <Dashboard venues={VENUES_DATABASE} />
        )}
      </div>

      {/* FOOTER - Hidden on Dashboard for pure SaaS operations feel */}
      {activeView !== 'dashboard' && <Footer setView={setView} />}
    </div>
  );
}
