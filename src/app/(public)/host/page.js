"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';

export default function HostPage() {
  const { addNewEvent } = useApp();
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    date: "",
    time: "",
    price: "",
    category: "Music",
    description: "",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5-R8zFKMoRz4oGPELWqxfGlvj2d5pNyFGLkjZCWa6IWs1ErqSSpAjYL0PqLD0h8WWYPUKZbwxEuMiCg0fuSH8tX9gAmVNBXkJE5mFr6ggGawKEbLUKFiJZIaB0kZZHO8c0_6hK8fh1iNfxsjZJDMjZiGXa_mAZLarTxqUykjYB-bR3StQ4d0qzSBhksTzzhNVDe_32jSJiU8T2YVUSrBkUzFTbxvkiyOzyIJrJBicgPS2HwoH314eU3r3y_3NBZ_OA_HwaVSRQmBH"
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.location || !formData.date) return;
    
    // Create new event
    addNewEvent({
      ...formData,
      price: Number(formData.price) || 0,
      priceLabel: Number(formData.price) > 0 ? `₦${Number(formData.price).toLocaleString()}` : "FREE ENTRY"
    });
    
    // Show success alert or navigate
    alert("Event draft created successfully! Redirecting to dashboard...");
    router.push('/dashboard/events');
  };

  return (
    <main className="max-w-container-max mx-auto px-gutter mb-20">
      {!showForm ? (
        <>
          {/* Hero Section */}
          <section className="mt-16 mb-24 flex flex-col md:flex-row items-center gap-12 animate-fade-in">
            <div className="w-full md:w-1/2 space-y-8">
              <h1 className="font-headline-xl text-headline-xl text-on-surface leading-tight">
                Sell tickets to your next event.
              </h1>
              <p className="font-body-lg text-body-lg text-text-muted max-w-md">
                Simple tools to help you manage and grow your community. ravepass handles the tech so you can focus on the vibe.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 brutalist-card flex items-center justify-center bg-surface-container-low group-hover:bg-primary-container transition-colors">
                    <span className="material-symbols-outlined text-on-surface group-hover:text-on-primary-container">bolt</span>
                  </div>
                  <span className="font-headline-md text-headline-md">Quick Setup</span>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 brutalist-card flex items-center justify-center bg-surface-container-low group-hover:bg-primary-container transition-colors">
                    <span className="material-symbols-outlined text-on-surface group-hover:text-on-primary-container">verified_user</span>
                  </div>
                  <span className="font-headline-md text-headline-md">Secure Payments</span>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 brutalist-card flex items-center justify-center bg-surface-container-low group-hover:bg-primary-container transition-colors">
                    <span className="material-symbols-outlined text-on-surface group-hover:text-on-primary-container">monitoring</span>
                  </div>
                  <span className="font-headline-md text-headline-md">Real-time Analytics</span>
                </div>
              </div>
              <div className="pt-4">
                <button 
                  onClick={() => setShowForm(true)}
                  className="font-button text-button px-12 py-5 brutalist-button-primary bg-primary text-white border-2 border-default brutalist-shadow hover:translate-x-[-2px] hover:translate-y-[-2px] active:scale-95 transition-all uppercase text-lg tracking-widest text-left"
                >
                  Create an Event
                </button>
              </div>
            </div>
            {/* Hero Image / Visual Representation */}
            <div className="w-full md:w-1/2">
              <div className="brutalist-card bg-white p-2 transform rotate-2 hover:rotate-0 transition-transform duration-500 overflow-hidden">
                <img 
                  referrerPolicy="no-referrer"
                  alt="Event Dashboard" 
                  className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBR340ToYPOOW0C-1MkHKCzyAgA5zvAoHln5BkG4owbw32TUSiN-ZdSiucfDayBv2FVcJcADZUCkzynt7fgWE0gz1L_VZApuc21e4i4u72uAsmq3RKa5sTTbYSJ5h0DxX2gRx9WdWlMaxGY-EB1Ze339aIagTGw1PEMbBu0fz7kCy2Kwa_PIRMC-v8f5qYWYYAxNDsoOJy1aHwuDey5RRjtrinB7fauGdgI6HAvRMsQcpo2Xa9lH0AoIKPAMRw72TmsvBzVscKp40B"
                />
              </div>
            </div>
          </section>

          {/* Stats / Proof Points */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-0 brutalist-card divide-y md:divide-y-0 md:divide-x divide-black mb-24 bg-white brutalist-shadow">
            <div className="p-12 text-center">
              <h3 className="font-headline-xl text-headline-xl mb-2">10k+</h3>
              <p className="font-label-caps text-label-caps text-text-muted uppercase tracking-widest">Events Hosted</p>
            </div>
            <div className="p-12 text-center">
              <h3 className="font-headline-xl text-headline-xl mb-2">2M+</h3>
              <p className="font-label-caps text-label-caps text-text-muted uppercase tracking-widest">Tickets Sold</p>
            </div>
            <div className="p-12 text-center">
              <h3 className="font-headline-xl text-headline-xl mb-2">99.9%</h3>
              <p className="font-label-caps text-label-caps text-text-muted uppercase tracking-widest">Uptime Record</p>
            </div>
          </section>

          {/* Featured Section Asymmetric */}
          <section className="mb-24 flex flex-col md:flex-row gap-12">
            <div className="flex-1 brutalist-card bg-primary-container p-8 text-on-primary-container relative overflow-hidden group hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
              <div className="relative z-10">
                <h2 className="font-headline-lg text-headline-lg mb-4 text-white">Built for Communities</h2>
                <p className="font-body-md text-body-md mb-8 opacity-90 text-white/90">Our platform isn't just a ticket shop. It's a suite of tools designed to help you communicate with your fans directly through built-in SMS and email campaigns.</p>
                <a className="font-button text-button text-white underline underline-offset-8 decoration-2 hover:decoration-4 transition-all" href="#">Learn about CRM →</a>
              </div>
              <span className="material-symbols-outlined absolute -bottom-10 -right-10 text-[200px] opacity-10 group-hover:scale-110 transition-transform duration-700">groups</span>
            </div>
            <div className="flex-1 brutalist-card bg-surface-subtle p-8 border-black border-2 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
              <h2 className="font-headline-lg text-headline-lg mb-4">Instant Payouts</h2>
              <p className="font-body-md text-body-md mb-8 text-text-muted">Same-day payouts for verified hosts, ensuring your event has the cash flow it needs to succeed. No monthly charges.</p>
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full border border-black bg-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-xs">check</span>
                </div>
                <span className="font-label-caps text-label-caps pt-1 font-bold">SECURE PAYMENT INTEGRATION</span>
              </div>
            </div>
          </section>
        </>
      ) : (
        /* Event Creation Form */
        <section className="mt-16 max-w-2xl mx-auto brutalist-card bg-white p-8 brutalist-shadow animate-fade-in">
          <div className="flex justify-between items-center mb-8 border-b border-default pb-4">
            <h2 className="font-headline-lg text-headline-lg uppercase">Create an Event Draft</h2>
            <button 
              onClick={() => setShowForm(false)}
              className="font-button text-button hover:text-primary underline"
            >
              CANCEL
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-label-caps uppercase">Event Title *</label>
              <input 
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-default bg-white font-body-md text-body-md transition-all outline-none" 
                placeholder="e.g. Electric Shore Sunset Party" 
                type="text"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps uppercase">Location / Venue *</label>
                <input 
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-default bg-white font-body-md text-body-md transition-all outline-none" 
                  placeholder="e.g. Hard Rock Beach, Lagos" 
                  type="text"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps uppercase">Category</label>
                <select 
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-default bg-white font-body-md text-body-md transition-all outline-none"
                >
                  <option value="Music">Music</option>
                  <option value="Workshops">Workshops</option>
                  <option value="Nightlife">Nightlife</option>
                  <option value="Art">Art</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps uppercase">Date *</label>
                <input 
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-default bg-white font-body-md text-body-md transition-all outline-none" 
                  placeholder="e.g. SEP 12, 2024" 
                  type="text"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps uppercase">Time</label>
                <input 
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-default bg-white font-body-md text-body-md transition-all outline-none" 
                  placeholder="e.g. 10:00 PM" 
                  type="text"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-label-caps uppercase">Ticket Price (₦) - Leave 0 for Free</label>
              <input 
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-default bg-white font-body-md text-body-md transition-all outline-none" 
                placeholder="e.g. 25000" 
                type="number"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-label-caps uppercase">Description</label>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-default bg-white font-body-md text-body-md transition-all outline-none" 
                placeholder="Give details about your event, DJ lineup, age requirements..."
              />
            </div>
            <button 
              type="submit"
              className="w-full py-4 bg-primary text-white border-2 border-default font-button text-button uppercase tracking-widest hover:brightness-110 transition-colors active:scale-95"
            >
              SUBMIT EVENT FOR REVIEW
            </button>
          </form>
        </section>
      )}
    </main>
  );
}
