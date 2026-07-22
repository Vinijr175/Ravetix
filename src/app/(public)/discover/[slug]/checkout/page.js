"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

const STEPS = ['Tickets', 'Your Info', 'Payment', 'Confirmation'];

export default function CheckoutPage({ params }) {
  const router = useRouter();
  const { checkoutEvent, checkoutTickets, completeCheckout, user } = useApp();
  const [step, setStep] = useState(0);
  const [attendeeInfo, setAttendeeInfo] = useState({ name: user.name || '', email: user.email || '', phone: '' });
  const [isProcessing, setIsProcessing] = useState(false);

  // Guard: redirect if nothing in checkout
  if (!checkoutEvent) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
        <span className="material-symbols-outlined text-6xl opacity-30">shopping_bag</span>
        <p className="font-headline-md text-xl">No tickets selected.</p>
        <Link href="/discover" className="font-button underline text-primary uppercase">Browse Events</Link>
      </div>
    );
  }

  const selectedTiers = Object.entries(checkoutTickets).filter(([, qty]) => qty > 0);
  const totalAmount = selectedTiers.reduce((acc, [tierName, qty]) => {
    const tier = checkoutEvent.ticketTiers?.find(t => t.name === tierName);
    return acc + ((tier?.price || 0) * qty);
  }, 0);
  const totalQty = selectedTiers.reduce((acc, [, qty]) => acc + qty, 0);

  const handlePayment = async () => {
    setIsProcessing(true);
    await new Promise(r => setTimeout(r, 1800)); // Simulate payment
    completeCheckout();
    setIsProcessing(false);
    setStep(3);
  };

  return (
    <main className="min-h-screen py-16 px-gutter">
      <div className="max-w-2xl mx-auto">
        {/* Stepper */}
        <div className="flex items-center mb-12">
          {STEPS.map((label, i) => (
            <React.Fragment key={i}>
              <div className="flex flex-col items-center gap-1">
                <div className={`w-8 h-8 border-2 border-black flex items-center justify-center font-bold text-sm transition-all ${
                  i <= step ? 'bg-primary text-white' : 'bg-white text-black'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className="font-label-caps text-xs uppercase hidden sm:block">{label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-1 transition-all ${i < step ? 'bg-primary' : 'bg-black/20'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step 0: Ticket Summary */}
        {step === 0 && (
          <div className="brutalist-card border-2 border-black p-8 brutalist-shadow bg-white animate-fade-in">
            <h2 className="font-headline-lg text-2xl uppercase mb-6 border-b-2 border-black pb-3">Order Summary</h2>
            <div className="space-y-3 mb-6">
              {selectedTiers.map(([tierName, qty]) => {
                const tier = checkoutEvent.ticketTiers?.find(t => t.name === tierName);
                return (
                  <div key={tierName} className="flex justify-between items-center py-3 border-b border-black/10">
                    <div>
                      <p className="font-body-md font-bold">{tierName} × {qty}</p>
                      <p className="font-body-sm text-sm text-text-muted">{checkoutEvent.title}</p>
                    </div>
                    <p className="font-headline-md font-black">
                      {(tier?.price || 0) === 0 ? 'FREE' : `₦${((tier?.price || 0) * qty).toLocaleString()}`}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between items-center border-t-2 border-black pt-4 mb-8">
              <span className="font-label-caps uppercase font-bold">Total</span>
              <span className="font-headline-md text-2xl font-black">
                {totalAmount === 0 ? 'FREE' : `₦${totalAmount.toLocaleString()}`}
              </span>
            </div>
            <button onClick={() => setStep(1)} className="w-full py-4 bg-primary text-white border-2 border-black font-button uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all">
              Continue to Your Info →
            </button>
          </div>
        )}

        {/* Step 1: Attendee Info */}
        {step === 1 && (
          <div className="brutalist-card border-2 border-black p-8 brutalist-shadow bg-white animate-fade-in">
            <h2 className="font-headline-lg text-2xl uppercase mb-6 border-b-2 border-black pb-3">Your Information</h2>
            <div className="space-y-5">
              {['name', 'email', 'phone'].map(field => (
                <div key={field}>
                  <label className="block font-label-caps text-xs uppercase tracking-widest mb-2">{field}{field !== 'phone' && ' *'}</label>
                  <input
                    type={field === 'email' ? 'email' : 'text'}
                    value={attendeeInfo[field]}
                    onChange={e => setAttendeeInfo(prev => ({ ...prev, [field]: e.target.value }))}
                    required={field !== 'phone'}
                    className="w-full px-4 py-3 border-2 border-black bg-white font-body-md outline-none focus:bg-surface-subtle transition-colors"
                    placeholder={field === 'name' ? 'Full Name' : field === 'email' ? 'you@example.com' : '+234 800 000 0000'}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-4 mt-8">
              <button onClick={() => setStep(0)} className="flex-1 py-4 border-2 border-black font-button uppercase tracking-widest hover:bg-surface-subtle transition-colors">← Back</button>
              <button
                onClick={() => { if (attendeeInfo.name && attendeeInfo.email) setStep(2); }}
                className="flex-1 py-4 bg-primary text-white border-2 border-black font-button uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all"
              >
                Continue to Payment →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <div className="brutalist-card border-2 border-black p-8 brutalist-shadow bg-white animate-fade-in">
            <h2 className="font-headline-lg text-2xl uppercase mb-6 border-b-2 border-black pb-3">Payment</h2>
            <div className="space-y-5 mb-6">
              <div>
                <label className="block font-label-caps text-xs uppercase tracking-widest mb-2">Card Number</label>
                <input className="w-full px-4 py-3 border-2 border-black bg-white font-body-md outline-none" placeholder="4242 4242 4242 4242" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-caps text-xs uppercase tracking-widest mb-2">Expiry</label>
                  <input className="w-full px-4 py-3 border-2 border-black bg-white font-body-md outline-none" placeholder="MM/YY" />
                </div>
                <div>
                  <label className="block font-label-caps text-xs uppercase tracking-widest mb-2">CVV</label>
                  <input className="w-full px-4 py-3 border-2 border-black bg-white font-body-md outline-none" placeholder="•••" />
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center border-t-2 border-black py-4 mb-6">
              <span className="font-label-caps uppercase">Paying</span>
              <span className="font-headline-md text-xl font-black">
                {totalAmount === 0 ? 'FREE' : `₦${totalAmount.toLocaleString()}`}
              </span>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep(1)} className="flex-1 py-4 border-2 border-black font-button uppercase tracking-widest hover:bg-surface-subtle transition-colors">← Back</button>
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="flex-1 py-4 bg-primary text-white border-2 border-black font-button uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all disabled:opacity-60"
              >
                {isProcessing ? 'Processing...' : `Pay ${totalAmount === 0 ? 'Free' : `₦${totalAmount.toLocaleString()}`} →`}
              </button>
            </div>
            <p className="text-xs text-text-muted text-center mt-4">🔒 Secured by Ravepass. Payment integration coming soon.</p>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div className="brutalist-card border-2 border-black p-12 brutalist-shadow bg-white text-center animate-fade-in">
            <div className="w-20 h-20 bg-primary border-2 border-black flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-4xl text-white">check_circle</span>
            </div>
            <h2 className="font-headline-xl text-4xl uppercase mb-4">You're In!</h2>
            <p className="font-body-lg text-text-muted mb-2">{checkoutEvent?.title}</p>
            <p className="font-body-md text-text-muted mb-8">{totalQty} ticket{totalQty > 1 ? 's' : ''} confirmed for <strong>{attendeeInfo.name}</strong></p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/discover" className="py-4 px-8 border-2 border-black font-button uppercase tracking-widest hover:bg-surface-subtle transition-colors">
                Browse More Events
              </Link>
              <Link href="/account/tickets" className="py-4 px-8 bg-primary text-white border-2 border-black font-button uppercase tracking-widest hover:brightness-110 transition-all">
                View My Tickets →
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
