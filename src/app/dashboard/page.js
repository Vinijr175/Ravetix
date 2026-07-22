"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { analyticsService } from '@/services/analyticsService';

function StatCard({ icon, label, value, sub }) {
  return (
    <div className="border border-outline-variant bg-surface-container-low p-6 flex items-start gap-4">
      <div className="w-12 h-12 bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
        <span className="material-symbols-outlined text-primary">{icon}</span>
      </div>
      <div>
        <p className="font-label-caps text-xs uppercase text-on-surface-variant tracking-widest mb-1">{label}</p>
        <p className="font-headline-lg text-2xl font-black text-on-surface">{value}</p>
        {sub && <p className="font-label-sm text-xs text-on-surface-variant mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function DashboardOverviewPage() {
  const { events, user } = useApp();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    analyticsService.getDashboardSummary(user?.email).then(setStats);
  }, [user]);

  const liveEvents = events.filter(e => e.status === 'live' || e.status === 'published');
  const totalRevenue = events.reduce((acc, e) => acc + (e.revenue || 0), 0);
  const totalSold = events.reduce((acc, e) => acc + (e.ticketsSold || 0), 0);

  const recentEvents = [...events].slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="font-headline-lg text-2xl uppercase">
          Welcome back, {user.name?.split(' ')[0] || 'Organizer'} 👋
        </h1>
        <p className="font-body-md text-on-surface-variant mt-1">Here's what's happening with your events.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon="confirmation_number" label="Total Tickets Sold" value={totalSold.toLocaleString()} sub="All time" />
        <StatCard icon="payments" label="Total Revenue" value={totalRevenue > 0 ? `₦${totalRevenue.toLocaleString()}` : '—'} sub="All events combined" />
        <StatCard icon="event" label="Active Events" value={liveEvents.length} sub="Live or published" />
        <StatCard icon="trending_up" label="Conversion Rate" value={`${stats?.conversionRate ?? '—'}%`} sub="Checkout to purchase" />
      </div>

      {/* Recent Events */}
      <div className="border border-outline-variant">
        <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant bg-surface-container-high">
          <h2 className="font-headline-md text-sm uppercase font-bold">Recent Events</h2>
          <Link href="/dashboard/events" className="font-label-caps text-xs uppercase text-primary hover:underline tracking-widest">
            View All →
          </Link>
        </div>
        {recentEvents.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-body-md text-on-surface-variant">No events yet.</p>
            <Link href="/host" className="mt-2 inline-block font-button text-primary underline text-sm uppercase">Create your first event</Link>
          </div>
        ) : (
          recentEvents.map(event => (
            <div key={event.id} className="flex items-center justify-between px-6 py-4 border-b border-outline-variant hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-outline-variant overflow-hidden bg-surface-container-high flex-shrink-0">
                  {event.image
                    ? <img src={event.image} alt={event.title} className="w-full h-full object-cover grayscale" />
                    : <span className="material-symbols-outlined text-on-surface-variant opacity-30 text-xl flex items-center justify-center w-full h-full">image</span>
                  }
                </div>
                <div>
                  <p className="font-body-md font-bold text-on-surface">{event.title}</p>
                  <p className="font-label-sm text-xs text-on-surface-variant">{event.date} · {event.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-right">
                <div className="hidden sm:block">
                  <p className="font-label-caps text-xs text-on-surface-variant uppercase">Sold</p>
                  <p className="font-body-md font-bold">{event.ticketsSold ?? 0}</p>
                </div>
                <div className="hidden sm:block">
                  <p className="font-label-caps text-xs text-on-surface-variant uppercase">Revenue</p>
                  <p className="font-body-md font-bold">{event.revenue > 0 ? `₦${event.revenue.toLocaleString()}` : '—'}</p>
                </div>
                <Link href={`/dashboard/events/${event.id}`} className="p-1.5 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </Link>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link href="/host" className="border border-outline-variant bg-surface-container-low p-6 flex items-center gap-4 hover:bg-surface-container-high transition-colors group">
          <span className="material-symbols-outlined text-primary text-3xl">add_circle</span>
          <div>
            <p className="font-body-md font-bold text-on-surface group-hover:text-primary transition-colors">Create New Event</p>
            <p className="font-label-sm text-xs text-on-surface-variant">Start the 5-step event wizard</p>
          </div>
        </Link>
        <Link href="/dashboard/analytics" className="border border-outline-variant bg-surface-container-low p-6 flex items-center gap-4 hover:bg-surface-container-high transition-colors group">
          <span className="material-symbols-outlined text-primary text-3xl">analytics</span>
          <div>
            <p className="font-body-md font-bold text-on-surface group-hover:text-primary transition-colors">View Analytics</p>
            <p className="font-label-sm text-xs text-on-surface-variant">Sales charts and performance metrics</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
