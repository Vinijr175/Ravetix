"use client";

import React, { useState } from 'react';

export default function HowItWorksPage() {
  const [activeView, setActiveView] = useState("attendee"); // "attendee" or "organizer"

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
      {/* Hero Section */}
      <section className="mt-16 md:mt-24 mb-16 text-center max-w-3xl mx-auto">
        <h1 className="font-headline-xl text-headline-xl mb-6 uppercase tracking-tight">The ultimate pass to every rave.</h1>
        <p className="font-body-lg text-body-lg text-text-muted mb-10">Whether you're looking for the next underground warehouse party or managing a festival for thousands, ravepass makes it seamless.</p>
        
        {/* Toggle Switch */}
        <div className="inline-flex p-1 bg-surface-container border border-default rounded-lg">
          <button 
            className={`px-8 py-3 font-button text-button rounded transition-all ${
              activeView === 'attendee' ? 'bg-black text-white' : 'text-on-surface hover:bg-surface-container-highest'
            }`}
            onClick={() => setActiveView("attendee")}
          >
            For Attendees
          </button>
          <button 
            className={`px-8 py-3 font-button text-button rounded transition-all ${
              activeView === 'organizer' ? 'bg-black text-white' : 'text-on-surface hover:bg-surface-container-highest'
            }`}
            onClick={() => setActiveView("organizer")}
          >
            For Organizers
          </button>
        </div>
      </section>

      {/* Attendee View */}
      {activeView === 'attendee' && (
        <div className="space-y-24 mb-24" id="view-attendee">
          {/* Step Grid */}
          <div className="bento-grid">
            <div className="col-span-12 md:col-span-8 bento-card p-8 flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
              <div>
                <span className="font-label-caps text-label-caps text-primary border border-primary px-3 py-1 rounded-full mb-6 inline-block">STEP 01</span>
                <h2 className="font-headline-lg text-headline-lg mb-4">Discover the underground.</h2>
                <p className="text-text-muted max-w-md">Browse curated events based on your favorite genres and locations. Our recommendation engine knows exactly where the vibe is tonight.</p>
              </div>
              <div className="mt-8 flex gap-2 overflow-hidden">
                <div className="w-24 h-32 bg-surface-container border border-default flex-shrink-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl text-primary">explore</span>
                </div>
                <div className="w-full h-32 bg-surface-container border border-default p-4">
                  <div className="w-1/2 h-4 bg-primary mb-2 opacity-20"></div>
                  <div className="w-3/4 h-2 bg-on-surface mb-2 opacity-10"></div>
                  <div className="w-2/3 h-2 bg-on-surface opacity-10"></div>
                </div>
              </div>
            </div>
            
            <div className="col-span-12 md:col-span-4 bento-card p-8 bg-primary text-on-primary hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
              <span className="font-label-caps text-label-caps border border-on-primary px-3 py-1 rounded-full mb-6 inline-block">STEP 02</span>
              <h2 className="font-headline-lg text-headline-lg mb-4">One-tap checkout.</h2>
              <p className="opacity-90">No bots. No hidden fees. Just the ticket price and a transparent transaction fee. Buy in seconds.</p>
              <div className="mt-12">
                <span className="material-symbols-outlined text-7xl" style={{ fontVariationSettings: "'FILL' 1" }}>confirmation_number</span>
              </div>
            </div>
            
            <div className="col-span-12 md:col-span-4 bento-card p-8 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
              <span className="font-label-caps text-label-caps text-primary border border-primary px-3 py-1 rounded-full mb-6 inline-block">STEP 03</span>
              <h2 className="font-headline-md text-headline-md mb-4">Digital Wallet.</h2>
              <p className="text-text-muted">Tickets live in your app, even offline. Never worry about bad signal at the warehouse entrance.</p>
              <div className="mt-8">
                <span className="material-symbols-outlined text-5xl">wallet</span>
              </div>
            </div>
            
            <div className="col-span-12 md:col-span-8 bento-card p-8 bg-surface-container hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
              <div className="flex flex-col md:flex-row gap-8 items-center h-full">
                <div className="flex-1">
                  <span className="font-label-caps text-label-caps text-primary border border-primary px-3 py-1 rounded-full mb-6 inline-block">STEP 04</span>
                  <h2 className="font-headline-lg text-headline-lg mb-4">Express Entry.</h2>
                  <p className="text-text-muted">Show your dynamic QR code and walk in. Safe, encrypted, and impossible to counterfeit.</p>
                </div>
                <div className="w-32 h-32 md:w-48 md:h-48 border-2 border-black p-2 bg-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-7xl">qr_code_2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Organizer View */}
      {activeView === 'organizer' && (
        <div className="space-y-24 mb-24" id="view-organizer">
          <div className="bento-grid">
            <div className="col-span-12 md:col-span-5 bento-card p-8 bg-black text-white hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] duration-150">
              <span className="font-label-caps text-label-caps text-primary border border-primary px-3 py-1 rounded-full mb-6 inline-block">01 CREATE</span>
              <h2 className="font-headline-lg text-headline-lg mb-4">Launch in minutes.</h2>
              <p className="opacity-80">Simple interface to upload media, set ticket tiers, and define entry requirements. Multi-day or single slots supported.</p>
              <div className="mt-12">
                <span className="material-symbols-outlined text-6xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>add_box</span>
              </div>
            </div>
            
            <div className="col-span-12 md:col-span-7 bento-card p-8 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
              <div className="flex flex-col h-full justify-between">
                <div>
                  <span className="font-label-caps text-label-caps text-primary border border-primary px-3 py-1 rounded-full mb-6 inline-block">02 ANALYZE</span>
                  <h2 className="font-headline-lg text-headline-lg mb-4">Real-time Sales Tracking.</h2>
                  <p className="text-text-muted">Watch your revenue grow in real-time. Detailed heatmaps of attendee demographics and referral sources.</p>
                </div>
                <div className="mt-8 h-32 w-full flex items-end gap-2">
                  <div className="w-full bg-primary h-1/4"></div>
                  <div className="w-full bg-primary h-2/4"></div>
                  <div className="w-full bg-primary h-3/4"></div>
                  <div className="w-full bg-primary h-full"></div>
                  <div className="w-full bg-primary h-4/5"></div>
                </div>
              </div>
            </div>
            
            <div className="col-span-12 md:col-span-12 bento-card p-8 flex flex-col md:flex-row items-center gap-12 bg-surface-subtle hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
              <div className="md:w-1/2">
                <span className="font-label-caps text-label-caps text-primary border border-primary px-3 py-1 rounded-full mb-6 inline-block">03 MANAGE</span>
                <h2 className="font-headline-xl text-headline-xl mb-4 uppercase tracking-tighter">Entry control redefined.</h2>
                <p className="text-text-muted">Our dedicated scanner app handles thousands of attendees per hour. Instant verification and capacity management tools built-in.</p>
              </div>
              <div className="md:w-1/2 grid grid-cols-2 gap-4">
                <div className="border border-black p-4 bg-white">
                  <span className="material-symbols-outlined mb-2">speed</span>
                  <p className="font-bold">Fast Scans</p>
                  <p className="text-xs opacity-60">0.2s response time</p>
                </div>
                <div className="border border-black p-4 bg-white">
                  <span className="material-symbols-outlined mb-2">signal_wifi_off</span>
                  <p className="font-bold">Offline Mode</p>
                  <p className="text-xs opacity-60">Works without signal</p>
                </div>
                <div className="border border-black p-4 bg-white col-span-2">
                  <span className="material-symbols-outlined mb-2">check_circle</span>
                  <p className="font-bold">Multi-device sync</p>
                  <p className="text-xs opacity-60">Syncs instantly when online</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
