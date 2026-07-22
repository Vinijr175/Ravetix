"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

export default function AccountTicketsPage() {
  const router = useRouter();
  const { user, events, checkoutEvent } = useApp();

  useEffect(() => {
    if (!user.isLoggedIn) router.replace('/login');
  }, [user]);

  if (!user.isLoggedIn) return null;

  // For MVP, we show events that are "live" as a placeholder for purchased tickets.
  // This will be replaced with real order history once backend is integrated.
  const myTickets = events.filter(e => e.ticketsSold > 0).slice(0, 4);

  return (
    <main className="min-h-screen py-16 px-gutter">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="font-headline-xl text-4xl uppercase">My Tickets</h1>
            <p className="font-body-md text-text-muted mt-1">Your upcoming events and ticket history.</p>
          </div>
          <Link href="/discover" className="font-button uppercase text-sm border-2 border-black px-5 py-2.5 hover:bg-surface-subtle transition-colors">
            Browse Events
          </Link>
        </div>

        {/* Tickets List */}
        {myTickets.length === 0 ? (
          <div className="border-2 border-dashed border-black py-24 text-center">
            <span className="material-symbols-outlined text-6xl opacity-20 mb-4 block">confirmation_number</span>
            <p className="font-headline-md text-xl mb-2">No tickets yet.</p>
            <p className="font-body-md text-text-muted mb-6">Find your next event and secure your spot.</p>
            <Link href="/discover" className="inline-block py-3 px-8 bg-primary text-white border-2 border-black font-button uppercase tracking-widest hover:brightness-110 transition-all">
              Discover Events →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {myTickets.map(event => (
              <div key={event.id} className="brutalist-card border-2 border-black bg-white flex flex-col sm:flex-row overflow-hidden hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all duration-300">
                {/* Event Image */}
                <div className="w-full sm:w-40 h-40 sm:h-auto border-b-2 sm:border-b-0 sm:border-r-2 border-black flex-shrink-0 overflow-hidden bg-surface-subtle">
                  {event.image ? (
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover grayscale" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-4xl opacity-30">event</span>
                    </div>
                  )}
                </div>

                {/* Ticket Info */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h3 className="font-headline-md text-xl uppercase leading-tight">{event.title}</h3>
                      <span className="flex-shrink-0 bg-primary text-white font-button text-xs px-2 py-0.5 border border-black uppercase">
                        Confirmed
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-text-muted font-body-sm">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">calendar_month</span>
                        {event.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        {event.time || 'TBC'}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        {event.location}
                      </span>
                    </div>
                  </div>

                  {/* QR Placeholder + Actions */}
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-black/10">
                    <div className="flex items-center gap-3">
                      {/* QR Code Placeholder */}
                      <div className="w-12 h-12 border-2 border-dashed border-black flex items-center justify-center bg-surface-subtle">
                        <span className="material-symbols-outlined text-sm opacity-40">qr_code_2</span>
                      </div>
                      <div>
                        <p className="font-label-caps text-xs uppercase text-text-muted">QR Ticket</p>
                        <p className="font-body-sm text-xs text-text-muted">Available after payment</p>
                      </div>
                    </div>
                    <Link href={`/discover/${event.id}`} className="font-button text-xs uppercase text-primary hover:underline">
                      View Event →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
