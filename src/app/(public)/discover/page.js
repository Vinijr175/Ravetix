"use client";

import React, { useEffect, useState } from 'react';
import { eventService } from '@/services/eventService';
import { EventGrid } from '@/features/events/components/EventGrid';

export default function DiscoverPage() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await eventService.getEvents();
        setEvents(data);
      } catch (error) {
        console.error("Failed to fetch events", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchEvents();
  }, []);

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    e.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen pb-20">
      
      {/* Discovery Hero */}
      <section className="bg-primary-container text-on-primary-container py-20 px-gutter border-b-2 border-black">
        <div className="max-w-container-max mx-auto">
          <h1 className="font-headline-xl text-5xl md:text-7xl uppercase mb-6 text-white brutalist-text-shadow">
            Discover <br/> Live Experiences
          </h1>
          <p className="font-body-lg text-lg text-white/90 max-w-2xl mb-10">
            Find the best raves, workshops, and exclusive gatherings in your city.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-xl flex items-center bg-white border-2 border-black p-2 brutalist-shadow focus-within:translate-x-[-2px] focus-within:translate-y-[-2px] transition-all">
            <span className="material-symbols-outlined text-black px-3">search</span>
            <input 
              type="text" 
              placeholder="Search by event name or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none font-body-md text-black py-2 placeholder-gray-500"
            />
          </div>
        </div>
      </section>

      {/* Events Grid Section */}
      <section className="max-w-container-max mx-auto px-gutter mt-16">
        <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-black">
          <h2 className="font-headline-lg text-3xl uppercase">Upcoming Events</h2>
        </div>

        {isLoading ? (
          <div className="py-20 flex justify-center">
            <span className="material-symbols-outlined animate-spin text-5xl opacity-50">refresh</span>
          </div>
        ) : (
          <EventGrid events={filteredEvents} emptyMessage="No events match your search." />
        )}
      </section>

    </main>
  );
}
