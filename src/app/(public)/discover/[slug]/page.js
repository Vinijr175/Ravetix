"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { eventService } from '@/services/eventService';

// TicketCard sub-component
function TicketCard({ tier, qty, onQtyChange }) {
  return (
    <div className="flex items-start justify-between gap-4 border-2 border-black p-5 bg-white hover:bg-surface-subtle transition-colors">
      <div className="flex-1">
        <p className="font-headline-md text-lg font-bold uppercase">{tier.name}</p>
        <p className="font-body-sm text-sm text-text-muted mt-1">{tier.description || "Standard entry"}</p>
        <p className="font-headline-md text-primary mt-2 text-xl font-black">
          {tier.price === 0 ? 'FREE' : `₦${tier.price.toLocaleString()}`}
        </p>
      </div>
      <div className="flex items-center gap-3 mt-1 border-2 border-black">
        <button
          onClick={() => onQtyChange(Math.max(0, qty - 1))}
          className="w-10 h-10 flex items-center justify-center hover:bg-surface-subtle transition-colors font-bold text-xl"
        >−</button>
        <span className="w-8 text-center font-headline-md font-bold">{qty}</span>
        <button
          onClick={() => onQtyChange(qty + 1)}
          className="w-10 h-10 flex items-center justify-center bg-primary text-white hover:brightness-110 transition-all font-bold text-xl"
        >+</button>
      </div>
    </div>
  );
}

export default function EventDetailPage({ params }) {
  const router = useRouter();
  const { setCheckout, user } = useApp();
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [ticketQtys, setTicketQtys] = useState({});

  useEffect(() => {
    const fetchEvent = async () => {
      const data = await eventService.getEvent(params.slug);
      if (!data) { router.push('/discover'); return; }
      setEvent(data);
      // Initialize quantities at 0
      const initialQtys = {};
      (data.ticketTiers || []).forEach(t => { initialQtys[t.name] = 0; });
      setTicketQtys(initialQtys);
      setIsLoading(false);
    };
    fetchEvent();
  }, [params.slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="material-symbols-outlined animate-spin text-5xl opacity-50">refresh</span>
      </div>
    );
  }

  const totalTickets = Object.values(ticketQtys).reduce((a, b) => a + b, 0);
  const totalPrice = event.ticketTiers?.reduce((acc, tier) => {
    return acc + (tier.price * (ticketQtys[tier.name] || 0));
  }, 0) || 0;

  const handleCheckout = () => {
    if (totalTickets === 0) return;
    if (!user.isLoggedIn) { router.push('/login'); return; }
    setCheckout(event, ticketQtys);
    router.push(`/discover/${event.id}/checkout`);
  };

  return (
    <main className="min-h-screen pb-24">
      {/* Event Hero Banner */}
      <div className="relative h-[50vh] min-h-[320px] border-b-2 border-black overflow-hidden bg-black">
        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover opacity-60 grayscale"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 md:p-12 max-w-3xl">
          <span className="inline-block bg-primary text-white font-button text-xs uppercase px-3 py-1 border-2 border-black mb-4">
            {event.category}
          </span>
          <h1 className="font-headline-xl text-4xl md:text-6xl text-white uppercase leading-tight">{event.title}</h1>
        </div>
      </div>

      <div className="max-w-container-max mx-auto px-gutter mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Event Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Details Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border-2 border-black brutalist-shadow">
            <div className="p-6 border-b-2 sm:border-b-0 sm:border-r-2 border-black">
              <p className="font-label-caps text-xs text-text-muted uppercase tracking-widest mb-1">Date</p>
              <p className="font-headline-md font-bold">{event.date}</p>
            </div>
            <div className="p-6 border-b-2 sm:border-b-0 sm:border-r-2 border-black">
              <p className="font-label-caps text-xs text-text-muted uppercase tracking-widest mb-1">Time</p>
              <p className="font-headline-md font-bold">{event.time || 'TBC'}</p>
            </div>
            <div className="p-6">
              <p className="font-label-caps text-xs text-text-muted uppercase tracking-widest mb-1">Venue</p>
              <p className="font-headline-md font-bold">{event.location}</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h2 className="font-headline-lg text-2xl uppercase mb-4 border-b-2 border-black pb-2">About this Event</h2>
            <p className="font-body-lg text-body-lg text-on-surface/80 leading-relaxed">{event.description}</p>
          </div>
        </div>

        {/* Right: Ticket Selector */}
        <div className="lg:col-span-1">
          <div className="brutalist-card border-2 border-black p-6 bg-white brutalist-shadow sticky top-24">
            <h2 className="font-headline-lg text-xl uppercase mb-6 border-b-2 border-black pb-3">Select Tickets</h2>
            <div className="space-y-4 mb-6">
              {(event.ticketTiers || []).map(tier => (
                <TicketCard
                  key={tier.name}
                  tier={tier}
                  qty={ticketQtys[tier.name] || 0}
                  onQtyChange={(val) => setTicketQtys(prev => ({ ...prev, [tier.name]: val }))}
                />
              ))}
            </div>

            {totalTickets > 0 && (
              <div className="flex justify-between items-center py-4 border-t-2 border-black mb-4">
                <span className="font-label-caps uppercase text-sm">Total ({totalTickets} ticket{totalTickets > 1 ? 's' : ''})</span>
                <span className="font-headline-md font-black text-xl">
                  {totalPrice === 0 ? 'FREE' : `₦${totalPrice.toLocaleString()}`}
                </span>
              </div>
            )}

            <button
              onClick={handleCheckout}
              disabled={totalTickets === 0}
              className="w-full py-4 bg-primary text-white border-2 border-black font-button uppercase tracking-widest disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110 active:scale-95 transition-all"
            >
              {totalTickets === 0 ? 'Select Tickets' : 'Proceed to Checkout →'}
            </button>
            {!user.isLoggedIn && totalTickets > 0 && (
              <p className="text-xs text-text-muted text-center mt-3">You will be asked to log in at checkout.</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
