"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function DashboardEventsPage() {
  const { events, toggleLike, setCheckout } = useApp();
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [dateFilter, setDateFilter] = useState("");

  // Cycle event status for quick mock editing
  const [liveEvents, setLiveEvents] = useState(events);

  const cycleStatus = (eventId) => {
    const updated = liveEvents.map(event => {
      if (event.id === eventId) {
        const nextStatus = event.status === 'live' ? 'ended' : event.status === 'ended' ? 'draft' : 'live';
        return { ...event, status: nextStatus };
      }
      return event;
    });
    setLiveEvents(updated);
    localStorage.setItem('ravepass_events', JSON.stringify(updated));
  };

  const filteredEvents = liveEvents.filter(event => {
    // Status match
    const statusMatch = statusFilter === "All Statuses" || event.status === statusFilter.toLowerCase();
    
    // Category match
    const categoryMatch = categoryFilter === "All Categories" || event.category === categoryFilter;
    
    // Date match (simplistic prefix or check)
    const dateMatch = dateFilter ? event.date.toLowerCase().includes(dateFilter.toLowerCase()) : true;

    return statusMatch && categoryMatch && dateMatch;
  });

  const formatCurrency = (val, priceLabel) => {
    const isUSD = priceLabel && priceLabel.includes('$');
    return isUSD ? `$${val.toLocaleString()}` : `₦${val.toLocaleString()}`;
  };

  return (
    <>
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-md">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Manage Events</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Create, edit, and track your event performance.</p>
        </div>
        <Link 
          href="/host"
          className="flex items-center gap-2 bg-primary text-on-primary-container px-md py-sm rounded font-label-md text-label-md hover:opacity-90 transition-all active:scale-95 shadow-lg text-white"
        >
          <span className="material-symbols-outlined">add</span>
          CREATE NEW EVENT
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-sm mb-6 bg-surface-container-low p-sm rounded-lg border border-outline-variant">
        <div className="flex items-center gap-2 px-sm py-xs bg-surface-container-high rounded border border-outline-variant text-on-surface font-label-md">
          <span className="material-symbols-outlined text-[18px]">filter_list</span>
          Filter By:
        </div>
        <select 
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-surface-container-lowest border-outline-variant text-on-surface rounded font-label-md py-xs px-sm focus:ring-primary border outline-none"
        >
          <option>All Statuses</option>
          <option>Live</option>
          <option>Draft</option>
          <option>Ended</option>
        </select>
        <select 
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-surface-container-lowest border-outline-variant text-on-surface rounded font-label-md py-xs px-sm focus:ring-primary border outline-none"
        >
          <option>All Categories</option>
          <option>Music</option>
          <option>Workshops</option>
          <option>Nightlife</option>
          <option>Art</option>
        </select>
        <div className="relative">
          <input 
            type="text"
            placeholder="Search date..."
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="bg-surface-container-lowest border-outline-variant text-on-surface rounded font-label-md py-xs px-sm focus:ring-primary border outline-none"
          />
        </div>
        <button 
          onClick={() => { setStatusFilter("All Statuses"); setCategoryFilter("All Categories"); setDateFilter(""); }}
          className="ml-auto text-primary font-label-md hover:underline transition-all"
        >
          Clear All
        </button>
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-outline-variant bg-surface-container rounded-xl">
          <span className="material-symbols-outlined text-on-surface-variant text-[48px] mb-4">search_off</span>
          <p className="font-body-lg text-body-lg text-on-surface-variant">No matching events found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {filteredEvents.map(event => (
            <div key={event.id} className="bento-card bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex flex-col group hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] duration-150">
              <div className="relative h-48 w-full overflow-hidden">
                <img 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  alt={event.title}
                  src={event.image}
                />
                <div className="absolute top-sm right-sm">
                  <span className={`px-sm py-xs rounded-full font-label-sm text-label-sm uppercase tracking-widest border text-white ${
                    event.status === 'live' 
                      ? 'bg-primary border-primary/20' 
                      : event.status === 'draft' 
                        ? 'bg-surface-container-highest text-on-surface-variant border-outline-variant' 
                        : 'bg-secondary-container text-on-secondary-container border-outline-variant'
                  }`}>
                    {event.status}
                  </span>
                </div>
              </div>
              <div className="p-md flex-1 flex flex-col justify-between">
                <div>
                  <div className="mb-md">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-xs">{event.title}</h3>
                    <div className="flex items-center text-on-surface-variant font-label-md mb-md">
                      <span className="material-symbols-outlined text-[16px] mr-xs">calendar_today</span>
                      {event.date} • {event.time || "11:00 PM"}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-sm mb-lg">
                    <div className="bg-surface-container-high p-sm rounded-lg border border-outline-variant/30">
                      <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">Tickets Sold</p>
                      <div className="flex items-end gap-1">
                        <span className="font-headline-sm text-headline-sm text-primary">{event.ticketsSold}</span>
                        <span className="font-label-md text-label-md text-on-surface-variant mb-1">/ {event.capacity}</span>
                      </div>
                    </div>
                    <div className="bg-surface-container-high p-sm rounded-lg border border-outline-variant/30">
                      <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">Revenue</p>
                      <span className="font-headline-sm text-headline-sm text-on-surface">{formatCurrency(event.revenue, event.priceLabel)}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-auto flex gap-xs pt-md border-t border-outline-variant">
                  <button 
                    onClick={() => cycleStatus(event.id)}
                    className="flex-1 bg-surface-container-highest text-on-surface py-2 rounded font-label-md hover:bg-outline-variant transition-colors flex items-center justify-center gap-1 border border-outline-variant"
                  >
                    <span className="material-symbols-outlined text-[18px]">sync</span>
                    Cycle Status
                  </button>
                  <Link 
                    href={`/events/${event.id}`}
                    className="flex-1 border border-outline-variant text-on-surface-variant py-2 rounded font-label-md hover:bg-surface-container-highest hover:text-on-surface transition-colors flex items-center justify-center gap-1 text-center"
                  >
                    <span className="material-symbols-outlined text-[18px]">visibility</span>
                    Public
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
