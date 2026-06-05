"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function DiscoverPage() {
  const { events, likedEvents, toggleLike, searchQuery } = useApp();
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);

  // Filter events based on activeCategory, searchQuery, and only show status 'live'
  const filteredEvents = events.filter(event => {
    // Only show live events in discover
    if (event.status !== "live") return false;
    
    // Category match
    const categoryMatch = activeCategory === "All" || event.category === activeCategory;
    
    // Search match
    const searchMatch = searchQuery
      ? event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        event.location.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    return categoryMatch && searchMatch;
  });

  const categories = ["All", "Music", "Workshops", "Nightlife", "Art"];

  const handleExplore = () => {
    const section = document.getElementById("events-section");
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="max-w-container-max mx-auto px-gutter">
      {/* Hero Section */}
      <section className="mt-16 mb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <h1 className="font-headline-xl text-headline-xl mb-6">Find your<br />next rave.</h1>
          <p className="font-body-lg text-body-lg text-text-muted max-w-xl mb-10">
            Discover the most electrifying events across the globe. From underground warehouse sets to sun-soaked festivals, ravepass connects you to the beat.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={handleExplore}
              className="bg-primary text-on-primary px-8 py-4 font-button text-button border-2 border-default hover:bg-primary-container transition-colors active:scale-95 duration-100"
            >
              EXPLORE EVENTS
            </button>
            <Link 
              href="/how-it-works"
              className="bg-surface text-on-surface px-8 py-4 font-button text-button border-2 border-default hover:bg-surface-subtle transition-colors text-center inline-block"
            >
              HOW IT WORKS
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="aspect-square border-2 border-default overflow-hidden">
            <img 
              referrerPolicy="no-referrer" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
              alt="Crowd at music festival with laser beams"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB81-ZHSTJM1os6ymFDsCPt3twzxH_wlE9VMykIAsxlXbXeT8tTdYL2xSumtAyOhNTLsyjzUKqKkLaBg67p_qqzAJPgrO9TyBpXYUqk9Aq4i6pNxknFWcCno2lQlznsS71D37jj08oe2IDxyw3HXNwHCP0Iogd9nRVm4rLKwMo1uLzjt2S6wQiVvTDMY-ETCdvZ33u3-G5gn6zUXY0nL0EUmqSEVA6obr2WnQPCkKQbqBRddzkXusIOb8akjClQoyJR8sYvbXeWoJwj"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-primary border-2 border-default p-6 hidden md:block">
            <div className="font-headline-lg text-on-primary">2.4k+</div>
            <div className="font-label-caps text-on-primary/80">LIVE EVENTS TODAY</div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section id="events-section" className="mb-12 scroll-mt-20">
        <div className="flex items-center justify-between border-b-2 border-default pb-4 overflow-x-auto">
          <div className="flex gap-8 whitespace-nowrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setVisibleCount(6);
                }}
                className={`font-button text-button pb-4 -mb-[18px] transition-all ${
                  activeCategory === cat 
                    ? "text-on-surface border-b-4 border-primary" 
                    : "text-text-muted hover:text-on-surface"
                }`}
              >
                {cat === "All" ? "All Events" : cat}
              </button>
            ))}
          </div>
          <button className="hidden md:flex items-center gap-2 font-button text-button text-on-surface border-2 border-default px-4 py-2 active:scale-95">
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            FILTERS
          </button>
        </div>
      </section>

      {/* Event Grid */}
      {filteredEvents.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-default my-12">
          <span className="material-symbols-outlined text-text-muted text-[48px] mb-4">search_off</span>
          <p className="font-body-lg text-body-lg text-text-muted">No events found matching your criteria.</p>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {filteredEvents.slice(0, visibleCount).map(event => {
            const isLiked = likedEvents.includes(event.id);
            return (
              <article 
                key={event.id}
                className="group border border-default bg-surface hover:translate-y-[-4px] transition-transform duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] border-b border-default overflow-hidden relative">
                    <img 
                      referrerPolicy="no-referrer" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      alt={event.title}
                      src={event.image}
                    />
                    <div className="absolute top-4 right-4 bg-primary text-on-primary px-3 py-1 font-label-caps border border-default">
                      {event.price === 0 ? "FREE" : event.priceLabel}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-headline-md text-headline-md mb-1">{event.title}</h3>
                        <p className="text-text-muted font-body-md flex items-center gap-1">
                          <span className="material-symbols-outlined text-[16px]">location_on</span>
                          {event.location}
                        </p>
                      </div>
                      <button 
                        onClick={() => toggleLike(event.id)}
                        className={`p-2 border border-default hover:bg-surface-subtle transition-colors flex items-center justify-center ${
                          isLiked ? "bg-primary-container/20 border-primary" : ""
                        }`}
                      >
                        <span 
                          className="material-symbols-outlined text-[20px]" 
                          style={{ fontVariationSettings: isLiked ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          favorite
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-default flex justify-between items-center bg-surface">
                  <span className="font-label-caps text-primary">{event.date}</span>
                  <Link 
                    href={`/events/${event.id}`}
                    className="font-button text-button underline underline-offset-4 hover:text-primary transition-colors"
                  >
                    VIEW DETAILS
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Load More */}
      {filteredEvents.length > visibleCount && (
        <div className="mt-20 mb-20 flex justify-center">
          <button 
            onClick={() => setVisibleCount(prev => prev + 3)}
            className="px-12 py-4 border-2 border-default font-button text-button hover:bg-on-surface hover:text-surface transition-colors active:scale-95"
          >
            LOAD MORE EVENTS
          </button>
        </div>
      )}
    </main>
  );
}
