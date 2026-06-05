"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function CheckoutPage() {
  const router = useRouter();
  const { checkoutEvent, checkoutTickets, completeCheckout } = useApp();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    newsletter: true
  });

  if (!checkoutEvent || Object.keys(checkoutTickets).length === 0) {
    return (
      <main className="max-w-container-max mx-auto px-gutter py-24 text-center">
        <span className="material-symbols-outlined text-[64px] text-text-muted mb-4">shopping_cart</span>
        <h1 className="font-headline-lg text-headline-lg mb-4">Your checkout is empty.</h1>
        <p className="font-body-md text-body-md text-text-muted mb-8">Go back to Discover and add event tickets to checkout.</p>
        <Link href="/" className="px-8 py-4 bg-primary text-white border-2 border-default font-button text-button uppercase tracking-wider">
          Explore Events
        </Link>
      </main>
    );
  }

  // Calculate ticket pricing
  const subtotal = Object.entries(checkoutTickets).reduce((acc, [tierName, qty]) => {
    const tier = checkoutEvent.ticketTiers.find(t => t.name === tierName);
    return acc + (tier ? tier.price * qty : 0);
  }, 0);

  // Commission is 4% + ₦100 per paid ticket
  const serviceFee = Object.entries(checkoutTickets).reduce((acc, [tierName, qty]) => {
    const tier = checkoutEvent.ticketTiers.find(t => t.name === tierName);
    if (tier && tier.price > 0) {
      return acc + (tier.price * 0.04 + 100) * qty;
    }
    return acc;
  }, 0);

  const total = subtotal + serviceFee;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handlePayNow = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please fill in your name and email.");
      return;
    }
    
    // Complete checkout in global context
    completeCheckout(formData);
    setIsSubmitted(true);
  };

  const formatCurrency = (val) => {
    const isUSD = checkoutEvent.priceLabel && checkoutEvent.priceLabel.includes('$');
    return isUSD ? `$${val.toLocaleString()}` : `₦${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  if (isSubmitted) {
    return (
      <main className="max-w-container-max mx-auto px-gutter py-20 text-center animate-fade-in">
        {/* Checkout Header & Progress */}
        <div className="mb-16 max-w-xl mx-auto">
          <h1 className="font-headline-xl text-headline-xl mb-8">Checkout</h1>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between font-label-caps text-label-caps uppercase text-text-muted">
              <span>Details</span>
              <span>Payment</span>
              <span className="text-primary font-bold">Success</span>
            </div>
            <div className="w-full grid grid-cols-3 gap-1">
              <div className="progress-bar-segment progress-bar-active"></div>
              <div className="progress-bar-segment progress-bar-active"></div>
              <div className="progress-bar-segment progress-bar-active"></div>
            </div>
          </div>
        </div>

        <div className="max-w-lg mx-auto brutalist-card bg-white p-8 brutalist-shadow text-center">
          <span className="material-symbols-outlined text-[64px] text-primary mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          <h2 className="font-headline-lg text-headline-lg uppercase mb-4">Order Confirmed!</h2>
          <p className="font-body-md text-body-md text-text-muted mb-6">
            Thank you, <strong>{formData.name}</strong>. Your tickets have been sent to <strong>{formData.email}</strong>.
          </p>

          <div className="border border-dashed border-default p-6 bg-surface-subtle mb-8 flex flex-col items-center">
            <div className="font-label-caps text-text-muted mb-2">ORDER REFERENCE</div>
            <div className="font-headline-md text-headline-md font-black tracking-widest mb-4">RP-{Math.floor(100000 + Math.random() * 900000)}</div>
            <div className="w-48 h-12 bg-black flex items-center justify-center text-white text-xs tracking-[8px] font-mono select-none">
              ||||| | ||| || |||
            </div>
            <div className="text-[10px] text-text-muted mt-2 font-mono uppercase">scan code at entrance</div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="px-8 py-3 bg-primary text-white border-2 border-default font-button text-button uppercase tracking-wider text-center flex-1">
              Find More Raves
            </Link>
            <Link href="/dashboard" className="px-8 py-3 bg-white text-black border-2 border-default font-button text-button uppercase tracking-wider text-center flex-1 hover:bg-surface-subtle">
              Dashboard
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-container-max mx-auto px-gutter py-12">
      {/* Checkout Header & Progress */}
      <div className="mb-16">
        <h1 className="font-headline-xl text-headline-xl mb-8">Checkout</h1>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between font-label-caps text-label-caps uppercase text-text-muted">
            <span className="text-primary font-bold">Details</span>
            <span className="">Payment</span>
            <span className="">Success</span>
          </div>
          <div className="w-full grid grid-cols-3 gap-1">
            <div className="progress-bar-segment progress-bar-active"></div>
            <div className="progress-bar-segment"></div>
            <div className="progress-bar-segment"></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Left Side: Form */}
        <section className="md:col-span-7">
          <form onSubmit={handlePayNow} className="flex flex-col gap-8">
            <div>
              <h2 className="font-headline-md text-headline-md mb-6 uppercase tracking-tight">Attendee Information</h2>
              <div className="space-y-6">
                <div className="flex flex-col gap-2">
                  <label className="font-label-caps text-label-caps uppercase">Full Name</label>
                  <input 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-default bg-white font-body-md text-body-md transition-all outline-none" 
                    placeholder="e.g. Alex Rivera" 
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label-caps text-label-caps uppercase">Email Address</label>
                  <input 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-default bg-white font-body-md text-body-md transition-all outline-none" 
                    placeholder="alex@ravepass.com" 
                    type="email"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label-caps text-label-caps uppercase">Phone Number</label>
                  <input 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-default bg-white font-body-md text-body-md transition-all outline-none" 
                    placeholder="+234 (0) 800-000-0000" 
                    type="tel"
                  />
                </div>
              </div>
            </div>
            
            <div className="pt-8 border-t border-secondary-container">
              <label className="flex items-center gap-3 group cursor-pointer select-none">
                <input 
                  type="checkbox"
                  name="newsletter"
                  checked={formData.newsletter}
                  onChange={handleInputChange}
                  className="hidden"
                />
                <div className={`w-5 h-5 border-2 border-default flex items-center justify-center transition-colors ${
                  formData.newsletter ? 'bg-primary border-primary' : 'bg-white'
                }`}>
                  {formData.newsletter && (
                    <span className="material-symbols-outlined text-xs font-bold text-white">check</span>
                  )}
                </div>
                <span className="font-body-md text-body-md">Keep me updated on future events and exclusive drops.</span>
              </label>
            </div>

            {/* Hidden Submit Button to allow form submission via enter key */}
            <button type="submit" className="hidden" />
          </form>
        </section>

        {/* Right Side: Order Summary */}
        <aside className="md:col-span-5">
          <div className="border-2 border-default p-8 bg-white brutalist-shadow">
            <h2 className="font-headline-md text-headline-md mb-8 uppercase tracking-tight">Order Summary</h2>
            <div className="space-y-6 mb-8">
              {Object.entries(checkoutTickets).map(([tierName, qty]) => {
                const tier = checkoutEvent.ticketTiers.find(t => t.name === tierName);
                if (!tier) return null;
                return (
                  <div key={tierName} className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-body-md">{checkoutEvent.title} - {tierName}</p>
                      <p className="text-text-muted font-label-caps uppercase mt-1">x{qty} Tickets</p>
                    </div>
                    <p className="font-bold">{formatCurrency(tier.price * qty)}</p>
                  </div>
                );
              })}
            </div>
            
            <div className="h-[1px] bg-default w-full mb-6"></div>
            
            <div className="space-y-2 mb-8">
              <div className="flex justify-between text-text-muted font-body-md">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-text-muted font-body-md">
                <span>Service Fee</span>
                <span>{formatCurrency(serviceFee)}</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-default mt-4">
                <span className="font-headline-md text-headline-md uppercase font-black">Total</span>
                <span className="font-headline-md text-headline-md font-black">{formatCurrency(total)}</span>
              </div>
            </div>
            
            <button 
              onClick={handlePayNow}
              className="w-full bg-primary text-white py-5 px-8 border-2 border-default font-headline-md text-headline-md font-bold uppercase tracking-widest hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[0px] active:translate-y-[0px] transition-all flex items-center justify-center gap-3 group brutalist-shadow hover:shadow-none"
            >
              Pay Now
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
            <p className="text-center text-text-muted font-label-caps uppercase mt-6 tracking-wider">Secure Encrypted Checkout</p>
          </div>

          {/* Event Details Card */}
          <div className="mt-8 border border-default p-6 bg-surface-container-low flex gap-4">
            <img 
              referrerPolicy="no-referrer"
              alt={checkoutEvent.title} 
              className="w-24 h-24 object-cover border border-default grayscale contrast-125" 
              src={checkoutEvent.image}
            />
            <div>
              <p className="font-label-caps text-label-caps text-primary uppercase">Event Details</p>
              <h3 className="font-headline-md text-headline-md leading-tight mt-1">{checkoutEvent.title}</h3>
              <div className="flex flex-col gap-1 mt-2 text-text-muted font-body-md">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  {checkoutEvent.date}
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  {checkoutEvent.location}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
