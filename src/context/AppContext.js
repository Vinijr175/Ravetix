"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialEvents } from '../data/events';

const AppContext = createContext(undefined);

export function AppProvider({ children }) {
  const [events, setEvents] = useState(initialEvents);
  const [likedEvents, setLikedEvents] = useState([]);
  const [checkoutEvent, setCheckoutEvent] = useState(null);
  const [checkoutTickets, setCheckoutTickets] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState({ name: "Alex Mercer", email: "alex@ravepass.com", isLoggedIn: false });

  // Load state from localStorage on mount
  useEffect(() => {
    const savedEvents = localStorage.getItem('ravepass_events');
    const savedLikes = localStorage.getItem('ravepass_likes');
    const savedUser = localStorage.getItem('ravepass_user');
    
    if (savedEvents) {
      try { setEvents(JSON.parse(savedEvents)); } catch (e) { console.error(e); }
    }
    if (savedLikes) {
      try { setLikedEvents(JSON.parse(savedLikes)); } catch (e) { console.error(e); }
    }
    if (savedUser) {
      try { setUser(JSON.parse(savedUser)); } catch (e) { console.error(e); }
    }
  }, []);

  // Helpers to save state
  const saveEvents = (newEvents) => {
    setEvents(newEvents);
    localStorage.setItem('ravepass_events', JSON.stringify(newEvents));
  };

  const saveLikes = (newLikes) => {
    setLikedEvents(newLikes);
    localStorage.setItem('ravepass_likes', JSON.stringify(newLikes));
  };

  const toggleLike = (id) => {
    const newLikes = likedEvents.includes(id)
      ? likedEvents.filter(x => x !== id)
      : [...likedEvents, id];
    saveLikes(newLikes);
  };

  const setCheckout = (event, tickets) => {
    setCheckoutEvent(event);
    setCheckoutTickets(tickets);
  };

  const completeCheckout = (attendeeDetails) => {
    if (!checkoutEvent) return;
    
    // Calculate total tickets and cost
    let totalQty = 0;
    let totalCost = 0;
    Object.entries(checkoutTickets).forEach(([tierName, qty]) => {
      totalQty += qty;
      const tier = checkoutEvent.ticketTiers.find(t => t.name === tierName);
      if (tier) {
        totalCost += tier.price * qty;
      }
    });

    // Update event stats
    const updatedEvents = events.map(e => {
      if (e.id === checkoutEvent.id) {
        return {
          ...e,
          ticketsSold: Math.min(e.capacity, e.ticketsSold + totalQty),
          revenue: e.revenue + totalCost
        };
      }
      return e;
    });

    saveEvents(updatedEvents);
    setCheckoutEvent(null);
    setCheckoutTickets({});
  };

  const addNewEvent = (newEvent) => {
    const fresh = {
      id: newEvent.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      ticketsSold: 0,
      revenue: 0,
      status: 'draft',
      ticketTiers: [
        { name: "General Admission", price: Number(newEvent.price) || 0, description: "Standard admission" }
      ],
      ...newEvent
    };
    saveEvents([fresh, ...events]);
  };

  const loginUser = (email) => {
    const updatedUser = { name: "Alex Mercer", email, isLoggedIn: true };
    setUser(updatedUser);
    localStorage.setItem('ravepass_user', JSON.stringify(updatedUser));
  };

  const logoutUser = () => {
    const updatedUser = { name: "", email: "", isLoggedIn: false };
    setUser(updatedUser);
    localStorage.setItem('ravepass_user', JSON.stringify(updatedUser));
  };

  return (
    <AppContext.Provider value={{
      events,
      likedEvents,
      toggleLike,
      checkoutEvent,
      checkoutTickets,
      setCheckout,
      completeCheckout,
      addNewEvent,
      user,
      loginUser,
      logoutUser,
      searchQuery,
      setSearchQuery
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
