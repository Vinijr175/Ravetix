"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { eventService } from '@/services/eventService';

const statusColors = {
  live: 'bg-green-100 text-green-800 border-green-800',
  draft: 'bg-yellow-100 text-yellow-800 border-yellow-800',
  ended: 'bg-gray-100 text-gray-600 border-gray-600',
  cancelled: 'bg-red-100 text-red-700 border-red-700',
  published: 'bg-green-100 text-green-800 border-green-800',
};

export default function DashboardEventsPage() {
  const { user, events } = useApp();
  const [myEvents, setMyEvents] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // For MVP, show all events (filtered by organizer once backend is live)
    setMyEvents(events);
  }, [events]);

  const filtered = filter === 'all' ? myEvents : myEvents.filter(e => e.status === filter);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg text-2xl uppercase">My Events</h1>
          <p className="font-body-md text-on-surface-variant mt-1">Manage your events, ticket tiers, and attendees.</p>
        </div>
        <Link
          href="/host"
          className="inline-flex items-center gap-2 bg-primary text-white border border-outline-variant font-label-md px-5 py-2.5 hover:brightness-110 transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Create New Event
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-0 border-2 border-outline-variant bg-surface-container-low w-fit">
        {['all', 'live', 'draft', 'ended'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2 font-label-caps text-xs uppercase tracking-widest transition-colors ${
              filter === f
                ? 'bg-primary text-white'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Events Table */}
      {filtered.length === 0 ? (
        <div className="border-2 border-dashed border-outline-variant py-20 text-center">
          <span className="material-symbols-outlined text-5xl text-on-surface-variant opacity-30 mb-4 block">event_busy</span>
          <p className="font-body-md text-on-surface-variant">No events found.</p>
          <Link href="/host" className="mt-4 inline-block font-button text-primary underline uppercase text-sm">Create your first event →</Link>
        </div>
      ) : (
        <div className="border border-outline-variant overflow-hidden">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-surface-container-high border-b border-outline-variant">
            <div className="col-span-4 font-label-caps text-xs uppercase text-on-surface-variant tracking-widest">Event</div>
            <div className="col-span-2 font-label-caps text-xs uppercase text-on-surface-variant tracking-widest">Date</div>
            <div className="col-span-2 font-label-caps text-xs uppercase text-on-surface-variant tracking-widest">Tickets Sold</div>
            <div className="col-span-2 font-label-caps text-xs uppercase text-on-surface-variant tracking-widest">Revenue</div>
            <div className="col-span-2 font-label-caps text-xs uppercase text-on-surface-variant tracking-widest">Status</div>
          </div>

          {/* Event Rows */}
          {filtered.map((event) => (
            <div
              key={event.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-6 py-5 border-b border-outline-variant hover:bg-surface-container-low transition-colors items-center group"
            >
              {/* Event Info */}
              <div className="col-span-4 flex items-center gap-4">
                <div className="w-14 h-14 flex-shrink-0 overflow-hidden border border-outline-variant bg-surface-container-high">
                  {event.image ? (
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-surface-variant opacity-40">image</span>
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-body-md font-bold text-on-surface truncate">{event.title}</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant truncate">{event.location}</p>
                </div>
              </div>

              {/* Date */}
              <div className="col-span-2">
                <p className="font-body-sm text-on-surface-variant">{event.date}</p>
              </div>

              {/* Tickets Sold */}
              <div className="col-span-2">
                <p className="font-body-md text-on-surface">
                  {event.ticketsSold?.toLocaleString() || 0}
                  {event.capacity ? <span className="text-on-surface-variant"> / {event.capacity.toLocaleString()}</span> : ''}
                </p>
                {event.capacity > 0 && (
                  <div className="mt-1 h-1.5 bg-surface-container-high rounded-full overflow-hidden w-24">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${Math.min(100, (event.ticketsSold / event.capacity) * 100)}%` }}
                    />
                  </div>
                )}
              </div>

              {/* Revenue */}
              <div className="col-span-2">
                <p className="font-body-md font-bold text-on-surface">
                  {event.revenue > 0 ? `₦${event.revenue.toLocaleString()}` : '—'}
                </p>
              </div>

              {/* Status + Actions */}
              <div className="col-span-2 flex items-center justify-between gap-2">
                <span className={`font-label-caps text-xs border px-2 py-0.5 uppercase tracking-widest ${statusColors[event.status] || 'bg-surface-container text-on-surface-variant border-outline-variant'}`}>
                  {event.status}
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/discover/${event.id}`}
                    title="View"
                    className="p-1.5 hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                  </Link>
                  <Link
                    href={`/dashboard/events/${event.id}`}
                    title="Manage"
                    className="p-1.5 hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">settings</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
