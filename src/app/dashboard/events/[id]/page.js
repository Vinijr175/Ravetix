"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { eventService } from '@/services/eventService';

export default function DashboardEventManagePage({ params }) {
  const router = useRouter();
  const { events, user } = useApp();
  const [event, setEvent] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    eventService.getEvent(params.id).then(data => {
      if (!data) router.push('/dashboard/events');
      else setEvent(data);
    });
  }, [params.id]);

  if (!event) {
    return (
      <div className="flex items-center justify-center h-64">
        <span className="material-symbols-outlined animate-spin text-4xl opacity-40">refresh</span>
      </div>
    );
  }

  const tabs = ['overview', 'tickets', 'orders', 'attendees'];

  return (
    <div className="space-y-6">
      {/* Back + Title */}
      <div className="flex items-center gap-3 mb-2">
        <button onClick={() => router.push('/dashboard/events')} className="font-label-caps text-xs uppercase text-on-surface-variant hover:text-primary transition-colors">
          ← My Events
        </button>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <h1 className="font-headline-lg text-2xl uppercase">{event.title}</h1>
          <p className="font-body-md text-on-surface-variant mt-1">{event.date} · {event.location}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href={`/discover/${event.id}`} target="_blank" className="px-4 py-2 border border-outline-variant font-label-caps text-xs uppercase hover:bg-surface-container-high transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px]">open_in_new</span> View Public Page
          </Link>
          <Link href="/host" className="px-4 py-2 bg-primary text-white font-label-caps text-xs uppercase hover:brightness-110 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px]">edit</span> Edit Event
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-outline-variant gap-0">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 font-label-caps text-xs uppercase tracking-widest border-b-2 transition-colors ${
              activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Tickets Sold', value: event.ticketsSold || 0, icon: 'confirmation_number' },
            { label: 'Capacity', value: event.capacity || '—', icon: 'groups' },
            { label: 'Revenue', value: event.revenue > 0 ? `₦${event.revenue.toLocaleString()}` : '—', icon: 'payments' },
          ].map(stat => (
            <div key={stat.label} className="border border-outline-variant bg-surface-container-low p-6">
              <p className="font-label-caps text-xs uppercase text-on-surface-variant tracking-widest mb-2">{stat.label}</p>
              <p className="font-headline-lg text-3xl font-black text-on-surface">{stat.value}</p>
            </div>
          ))}
          <div className="col-span-1 sm:col-span-3 border border-outline-variant bg-surface-container-low p-6">
            <p className="font-label-caps text-xs uppercase text-on-surface-variant tracking-widest mb-3">About</p>
            <p className="font-body-md text-on-surface/80">{event.description || 'No description.'}</p>
          </div>
        </div>
      )}

      {activeTab === 'tickets' && (
        <div className="space-y-3">
          {(event.ticketTiers || []).map((tier, i) => (
            <div key={i} className="flex justify-between items-center border border-outline-variant p-5 bg-surface-container-low hover:bg-surface-container-high transition-colors">
              <div>
                <p className="font-body-md font-bold text-on-surface">{tier.name}</p>
                <p className="font-label-sm text-xs text-on-surface-variant mt-0.5">{tier.description || 'Standard entry'}</p>
              </div>
              <p className="font-headline-md text-xl font-black text-primary">
                {tier.price === 0 ? 'FREE' : `₦${tier.price.toLocaleString()}`}
              </p>
            </div>
          ))}
          {(event.ticketTiers || []).length === 0 && (
            <p className="text-on-surface-variant font-body-md py-8 text-center">No ticket tiers defined.</p>
          )}
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="border border-dashed border-outline-variant py-16 text-center">
          <span className="material-symbols-outlined text-4xl text-on-surface-variant opacity-30 block mb-3">receipt_long</span>
          <p className="font-body-md text-on-surface-variant">Orders will appear here after real checkout integration.</p>
        </div>
      )}

      {activeTab === 'attendees' && (
        <div className="border border-dashed border-outline-variant py-16 text-center">
          <span className="material-symbols-outlined text-4xl text-on-surface-variant opacity-30 block mb-3">people</span>
          <p className="font-body-md text-on-surface-variant">Attendee list will appear here after checkout integration.</p>
        </div>
      )}
    </div>
  );
}
