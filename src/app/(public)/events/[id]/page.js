"use client";

import React, { useState } from 'react';
import { notFound, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function EventDetailsPage({ params }) {
  const router = useRouter();
  const { events, likedEvents, toggleLike, setCheckout } = useApp();
  
  // Find event
  const event = events.find(e => e.id === params.id);
  
  if (!event) {
    notFound();
  }

  const isLiked = likedEvents.includes(event.id);

  // Local state for quantities of each ticket tier
  const [quantities, setQuantities] = useState(
    event.ticketTiers.reduce((acc, tier) => {
      acc[tier.name] = 0;
      return acc;
    }, {})
  );

  const handleQtyChange = (tierName, amount) => {
    setQuantities(prev => {
      const current = prev[tierName] || 0;
      const next = Math.max(0, current + amount);
      return { ...prev, [tierName]: next };
    });
  };

  const totalTickets = Object.values(quantities).reduce((a, b) => a + b, 0);
  
  // Calculate Subtotal, Fees (4% + 100 Naira per ticket), and Total
  const subtotal = Object.entries(quantities).reduce((acc, [tierName, qty]) => {
    const tier = event.ticketTiers.find(t => t.name === tierName);
    return acc + (tier ? tier.price * qty : 0);
  }, 0);

  // If subtotal is 0 or all tickets are free, fees are 0
  const fees = Object.entries(quantities).reduce((acc, [tierName, qty]) => {
    const tier = event.ticketTiers.find(t => t.name === tierName);
    if (tier && tier.price > 0) {
      // 4% commission + 100 Naira per ticket
      return acc + (tier.price * 0.04 + 100) * qty;
    }
    return acc;
  }, 0);

  const total = subtotal + fees;

  const handleCheckout = () => {
    if (totalTickets === 0) return;
    
    // Filter only tiers with quantities > 0
    const selectedTickets = {};
    Object.entries(quantities).forEach(([tierName, qty]) => {
      if (qty > 0) {
        selectedTickets[tierName] = qty;
      }
    });

    setCheckout(event, selectedTickets);
    router.push('/checkout');
  };

  const formatCurrency = (val) => {
    // If it's a USD event, format as $, otherwise format as ₦
    const isUSD = event.priceLabel && event.priceLabel.includes('$');
    return isUSD ? `$${val.toLocaleString()}` : `₦${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <>
      {/* Hero Header Section */}
      <header className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden border-b border-default bg-on-background">
        <img 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-60" 
          alt={event.title}
          src={event.image}
        />
        <div className="absolute inset-0 flex flex-col justify-end p-gutter md:p-margin-desktop max-w-container-max mx-auto">
          <div className="max-w-3xl">
            <div className="inline-block bg-primary text-on-primary px-3 py-1 mb-4 border border-default font-label-caps text-label-caps uppercase">{event.date}</div>
            <h1 className="font-headline-xl text-headline-xl text-white leading-none uppercase mb-6">{event.title}</h1>
            <div className="flex flex-wrap gap-4 text-white font-body-lg text-body-lg">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined">location_on</span>
                <span>{event.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined">schedule</span>
                <span>{event.time || "22:00 - 04:00"}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-container-max mx-auto px-gutter py-16">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12">
          {/* Left Column: Content */}
          <div className="lg:col-span-8 space-y-16">
            {/* About Section */}
            <section>
              <h2 className="font-headline-lg text-headline-lg mb-8 flex items-center gap-3">
                <span className="w-8 h-1 bg-primary"></span>
                About the Event
              </h2>
              <div className="space-y-6 text-on-surface font-body-lg text-body-lg leading-relaxed max-w-2xl">
                <p>{event.description}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-8">
                  <div className="border border-default p-4 bg-white">
                    <span className="material-symbols-outlined text-primary mb-2">music_note</span>
                    <p className="font-bold text-label-caps">GENRE</p>
                    <p className="text-body-md">{event.category === 'Music' ? 'House / Techno' : event.category}</p>
                  </div>
                  <div className="border border-default p-4 bg-white">
                    <span className="material-symbols-outlined text-primary mb-2">error</span>
                    <p className="font-bold text-label-caps">AGE</p>
                    <p className="text-body-md">21+ Only</p>
                  </div>
                  <div className="border border-default p-4 bg-white">
                    <span className="material-symbols-outlined text-primary mb-2">local_bar</span>
                    <p className="font-bold text-label-caps">EXTRAS</p>
                    <p className="text-body-md">Open Bar VIP</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Lineup Section (Bento Inspired) */}
            <section>
              <h2 className="font-headline-lg text-headline-lg mb-8 flex items-center gap-3">
                <span className="w-8 h-1 bg-primary"></span>
                The Lineup
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="col-span-2 row-span-2 bento-card relative overflow-hidden group">
                  <img 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                    alt="Headliner Artist"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOFQZ-VhilIt2RgvUPwKErCPvF8DUDCph7DY2Yw8ptcapAT23xHBkezFmOyzbcfKlsLVs47-HyEqBGoaFmdciv0xLSWs0OeTFFBx6wMPHkrBj8POqxTmdDdkyw3umhGL3dxez2vu-jNVICZ4LlIdyRm3rKd9uVPeTlTVPeWOMZOQOLu1C0anpEN6wTvT77pDz5kcJyfYoYPvjWWunoB1HoV_67B2nZnJQ-E_fqShHKjA8cKmUILjV1jW0M8nQRA2GoAQkZhfsFeQ5I"
                  />
                  <div className="absolute bottom-0 left-0 p-4 bg-white border-t border-r border-black w-full">
                    <p className="font-label-caps text-primary">HEADLINER</p>
                    <h3 className="font-headline-md text-headline-md uppercase">VANTABLACK</h3>
                  </div>
                </div>
                
                <div className="bento-card bg-surface-subtle p-6 flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
                  <h3 className="font-headline-md text-headline-md uppercase">SYRENE</h3>
                  <span className="material-symbols-outlined text-4xl text-on-surface opacity-20">graphic_eq</span>
                </div>
                
                <div className="bento-card relative overflow-hidden">
                  <img 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                    alt="Vinyl Turntable"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7AMGu1xHcFZBPh9VSdulaod8Ks3WuXYbgVGnywJPd7sscAtfpVuc7FsWxmOo0PEDno5-M4sux3zp0kLRYTsBLMqhsqWpbHZm5G_NyU-DgNuVupVkHqOdWfvdA4Dt9dm3otHtVwqg4C4iXfiFxLjeJv7Ftjx7f0W9ojVSnBFUuG92lmpSBUY3_3lKm17qwsgCkracnc7BauEh7a7t4UMeYIPLnvEHk56d5Gav9CPIzfzgMRHue9y7nPvRlF350z0bzU6qxfQW4Q7HX"
                  />
                </div>
                
                <div className="bento-card bg-primary text-on-primary p-6 flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
                  <h3 className="font-headline-md text-headline-md uppercase text-white">KINETIC</h3>
                  <span className="material-symbols-outlined text-4xl opacity-50 text-white">bolt</span>
                </div>
                
                <div className="bento-card bg-on-background text-on-primary-container p-6 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] duration-150">
                  <h3 className="font-headline-md text-headline-md uppercase text-white">ORBIT</h3>
                </div>
                
                <div className="col-span-2 bento-card bg-surface p-6 flex items-center justify-between border-2 border-black hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
                  <span className="font-body-lg font-bold">MANY MORE TBA...</span>
                  <span className="material-symbols-outlined">add_circle</span>
                </div>
              </div>
            </section>

            {/* Venue Location Section */}
            <section>
              <h2 className="font-headline-lg text-headline-lg mb-8 flex items-center gap-3">
                <span className="w-8 h-1 bg-primary"></span>
                Venue
              </h2>
              <div className="border border-default w-full aspect-video md:aspect-[21/9] overflow-hidden bg-surface-container-high">
                <img 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-110" 
                  alt="Venue Map Location"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNK4hrbfCZnagx6eDBfGONZnb3_Nvq0oZVaOq89DBaIfBcGx3S5rzFCUXwFd4juZpt3ZxktLPNoOsl611j-zZV3Wt2jd1TeZByOLBGrGKbPXSkeop9mhXD-c9ISzI0JV8ll4xpOrc0eVhuzsACjN9Azcb_aK2Ad6UVghDM9XrGb3MDKXJ1G7GJ5PmdNdMyDQr3jRHzIi0gI2nIKMPGOtiR3GE_mqSNhfO3Xab9SBuzqYpTon5Sa9bDqDwxD9mHKgw1Dn7GD8-VQGvH"
                />
              </div>
              <div className="mt-4 flex justify-between items-start">
                <div>
                  <p className="font-bold">{event.location.split(',')[0]}</p>
                  <p className="text-text-muted">{event.location}</p>
                </div>
                <a 
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://maps.google.com/?q=${encodeURIComponent(event.location)}`}
                  className="flex items-center gap-2 underline font-bold uppercase tracking-widest text-label-caps hover:text-primary transition-colors cursor-pointer"
                >
                  Open in Maps
                  <span className="material-symbols-outlined text-sm">north_east</span>
                </a>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Ticket Widget */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white border-2 border-default brutalist-shadow p-6">
                <h3 className="font-headline-md text-headline-md mb-6 uppercase border-b border-default pb-4">Tickets</h3>
                
                <div className="space-y-4">
                  {event.ticketTiers.map(tier => {
                    const qty = quantities[tier.name] || 0;
                    return (
                      <div key={tier.name} className="p-4 border border-default bg-white hover:bg-surface-bright transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-bold">{tier.name}</p>
                            <p className="text-label-caps text-text-muted mt-1">{tier.description || "GENERAL ADMISSION"}</p>
                          </div>
                          <p className="font-bold">{tier.price === 0 ? "FREE" : formatCurrency(tier.price)}</p>
                        </div>
                        
                        <div className="flex gap-2 mt-4">
                          <div className="flex border border-default items-center bg-white">
                            <button 
                              onClick={() => handleQtyChange(tier.name, -1)}
                              disabled={qty === 0}
                              className="px-3 py-1 hover:bg-secondary-container transition-colors disabled:opacity-30"
                            >
                              -
                            </button>
                            <span className="px-4 font-bold text-center w-10">{qty}</span>
                            <button 
                              onClick={() => handleQtyChange(tier.name, 1)}
                              className="px-3 py-1 hover:bg-secondary-container transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <button 
                            disabled={qty === 0}
                            onClick={handleCheckout}
                            className="flex-1 py-2 bg-primary text-white border border-default font-button text-button uppercase hover:translate-x-[2px] hover:translate-y-[2px] transition-transform active:scale-95 disabled:opacity-50 disabled:hover:translate-x-0 disabled:hover:translate-y-0"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 pt-6 border-t border-default space-y-4">
                  <div className="flex justify-between font-label-caps">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between font-label-caps text-text-muted">
                    <span>Fees (4% + ₦100)</span>
                    <span>{formatCurrency(fees)}</span>
                  </div>
                  <div className="flex justify-between font-headline-md text-headline-md">
                    <span className="uppercase font-black">Total</span>
                    <span className="font-black">{formatCurrency(total)}</span>
                  </div>
                  <button 
                    onClick={handleCheckout}
                    disabled={totalTickets === 0}
                    className="w-full py-4 bg-black text-white font-headline-md text-headline-md uppercase border border-default hover:bg-primary transition-colors disabled:opacity-50 active:scale-[0.98]"
                  >
                    Checkout Now
                  </button>
                  <p className="text-center text-[10px] text-text-muted uppercase tracking-widest">Secure checkout by ravepass</p>
                </div>
              </div>

              {/* Share Widget */}
              <div className="border border-default p-4 flex justify-between items-center bg-white">
                <p className="font-bold uppercase text-label-caps">Share with friends</p>
                <div className="flex gap-3">
                  <button 
                    onClick={() => alert(`Copied event URL: ${window.location.href}`)}
                    className="w-8 h-8 border border-default flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">share</span>
                  </button>
                  <button 
                    onClick={() => toggleLike(event.id)}
                    className={`w-8 h-8 border border-default flex items-center justify-center hover:bg-primary hover:text-white transition-colors ${
                      isLiked ? 'bg-primary text-white' : ''
                    }`}
                  >
                    <span 
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: isLiked ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      favorite
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
