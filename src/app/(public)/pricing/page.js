"use client";

import React from 'react';
import Link from 'next/link';

export default function PricingPage() {
  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-gutter pb-16">
      {/* Hero Section */}
      <section className="mt-16 md:mt-24 text-center">
        <h1 className="font-headline-xl text-headline-xl mb-6 uppercase">Pricing that moves with you.</h1>
        <p className="font-body-lg text-body-lg max-w-2xl mx-auto text-text-muted">Simple, transparent, and built for organizers. No hidden fees. No complex tiers. Just growth.</p>
      </section>

      {/* Pricing Grid */}
      <section className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Free Events Card */}
        <div className="md:col-span-4 brutalist-card bg-white p-8 flex flex-col h-full hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
          <div className="mb-auto">
            <div className="inline-block px-3 py-1 bg-surface-container border border-default font-label-caps text-label-caps mb-6 uppercase">Community First</div>
            <h2 className="font-headline-lg text-headline-lg mb-2">Free Events</h2>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="font-headline-xl text-headline-xl">₦0</span>
              <span className="font-body-md text-body-md text-text-muted">/per ticket</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 font-body-md text-body-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Unlimited free tickets
              </li>
              <li className="flex items-center gap-3 font-body-md text-body-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Standard RSVPs
              </li>
              <li className="flex items-center gap-3 font-body-md text-body-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Event analytics
              </li>
            </ul>
          </div>
          <Link href="/signup" className="w-full py-4 border-2 border-default font-button text-button uppercase tracking-widest hover:bg-surface-container transition-colors text-center inline-block">
            Get Started
          </Link>
        </div>

        {/* Paid Events Card (Featured) */}
        <div className="md:col-span-4 brutalist-card bg-white p-8 border-2 border-primary relative flex flex-col h-full transform md:scale-105 z-10 hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 font-label-caps text-label-caps border-2 border-default">MOST POPULAR</div>
          <div className="mb-auto">
            <div className="inline-block px-3 py-1 bg-primary-fixed border border-default font-label-caps text-label-caps mb-6 uppercase">Scale Fast</div>
            <h2 className="font-headline-lg text-headline-lg mb-2">Paid Events</h2>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="font-headline-xl text-headline-xl">4%</span>
              <span className="font-headline-md text-headline-md">+ ₦100</span>
            </div>
            <p className="font-body-md text-body-md text-text-muted mb-8 italic">Organizers can choose to pass these fees to ticket buyers.</p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 font-body-md text-body-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Full Ticketing Suite
              </li>
              <li className="flex items-center gap-3 font-body-md text-body-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Secure Payouts
              </li>
              <li className="flex items-center gap-3 font-body-md text-body-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Discount Code Engine
              </li>
              <li className="flex items-center gap-3 font-body-md text-body-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Waitlist Management
              </li>
            </ul>
          </div>
          <Link href="/signup" className="w-full py-4 bg-primary text-white border-2 border-default font-button text-button uppercase tracking-widest hover:bg-primary-container transition-colors text-center inline-block">
            Create Event
          </Link>
        </div>

        {/* Pro / Box Office Card */}
        <div className="md:col-span-4 brutalist-card bg-white p-8 flex flex-col h-full hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] duration-150">
          <div className="mb-auto">
            <div className="inline-block px-3 py-1 bg-surface-container-highest border border-default font-label-caps text-label-caps mb-6 uppercase">Professional</div>
            <h2 className="font-headline-lg text-headline-lg mb-2">Box Office</h2>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="font-headline-xl text-headline-xl">Custom</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 font-body-md text-body-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                On-site Point of Sale
              </li>
              <li className="flex items-center gap-3 font-body-md text-body-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Dedicated Account Mgr
              </li>
              <li className="flex items-center gap-3 font-body-md text-body-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Advanced API access
              </li>
              <li className="flex items-center gap-3 font-body-md text-body-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Branded Guest Lists
              </li>
            </ul>
          </div>
          <a href="mailto:sales@ravepass.com" className="w-full py-4 border-2 border-default font-button text-button uppercase tracking-widest hover:bg-surface-container transition-colors text-center inline-block">
            Contact Sales
          </a>
        </div>
      </section>

      {/* Box Office/Pro Features Section */}
      <section className="mt-32">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg uppercase mb-4">The Box Office Toolkit</h2>
          <p className="font-body-md text-body-md text-text-muted">Hardened tools for major venues and recurring events.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Feature 1 */}
          <div className="p-8 border border-default bg-white hover:-translate-y-0.5 transition-transform duration-150">
            <div className="w-12 h-12 bg-surface-container-highest border border-default flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">terminal</span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-3">POS Integration</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Seamless hardware integration for at-the-door ticket sales, merchandise, and beverage tokens.</p>
          </div>
          {/* Feature 2 */}
          <div className="p-8 border border-default bg-white hover:-translate-y-0.5 transition-transform duration-150">
            <div className="w-12 h-12 bg-surface-container-highest border border-default flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">groups</span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-3">Staff Controls</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Granular permissions for door staff, box office managers, and marketing partners with custom dashboards.</p>
          </div>
          {/* Feature 3 */}
          <div className="p-8 border border-default bg-white hover:-translate-y-0.5 transition-transform duration-150">
            <div className="w-12 h-12 bg-surface-container-highest border border-default flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">analytics</span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-3">Deep Intelligence</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Real-time occupancy tracking, heatmaps of peak entry times, and customer lifetime value reporting.</p>
          </div>
        </div>
      </section>

      {/* Image Break Asymmetric Layout */}
      <section className="mt-32 grid grid-cols-1 md:grid-cols-12 items-center gap-gutter bg-surface-subtle border-y border-default py-16 -mx-margin-mobile md:-mx-gutter md:px-gutter">
        <div className="md:col-span-7 px-margin-mobile">
          <div className="brutalist-card aspect-video relative overflow-hidden group">
            <img 
              referrerPolicy="no-referrer"
              alt="Concert Venue" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBClZtrT4rm5gytOjjDB5In4V6OL_OW__F2OWxx6N-Ft9l9Dg3ASkn1OuQC50SDdA6LbqGLubHIJlBqYxWIFfFTKV5QCEEOe60CQLzhK38Gq60xqExdBB9HWxQhwhv1Hu-7gVJC9uEQavewXelXZwPEUIKI-Wa4ZgSBsKD7e1acw_Y-35HZoqzixinMHZCjqcvR8xSPrEHLaDcQ7B1GK3P2qY7fhZ72sqfR7mUk-ewsmaduOpKBMAjkYP8gX3xl2-Hb6SivHNqFnDz_"
            />
            <div className="absolute inset-0 border-[10px] border-white/20 pointer-events-none"></div>
          </div>
        </div>
        <div className="md:col-span-5 px-margin-mobile">
          <h2 className="font-headline-lg text-headline-lg mb-6 uppercase">Focus on the Vibe.<br />We handle the math.</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
            We designed ravepass to be invisible. From checkout to payout, our system ensures the money moves instantly so you can focus on curation. No monthly fees means we only win when you win.
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">1</div>
              <span className="font-body-md text-body-md font-bold">Instant Payouts</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">2</div>
              <span className="font-body-md text-body-md font-bold">0% Risk for Organizers</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">3</div>
              <span className="font-body-md text-body-md font-bold">Global Currency Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section (Minimalist) */}
      <section className="mt-32 max-w-3xl mx-auto">
        <h2 className="font-headline-lg text-headline-lg mb-12 text-center uppercase">Frequently Asked</h2>
        <div className="space-y-0 border-t border-default">
          <details className="group border-b border-default cursor-pointer">
            <summary className="flex justify-between items-center py-6 font-headline-md text-headline-md list-none">
              What is the promoter fee?
              <span className="material-symbols-outlined transition-transform group-open:rotate-45">add</span>
            </summary>
            <div className="pb-6 font-body-md text-body-md text-text-muted">
              We charge a flat 4% + ₦100 per paid ticket. This fee covers our payment gateway integrations, ticket delivery, security, and organizer support.
            </div>
          </details>
          <details className="group border-b border-default cursor-pointer">
            <summary className="flex justify-between items-center py-6 font-headline-md text-headline-md list-none">
              Can I pass fees to the customer?
              <span className="material-symbols-outlined transition-transform group-open:rotate-45">add</span>
            </summary>
            <div className="pb-6 font-body-md text-body-md text-text-muted">
              Absolutely. In your event settings, you can toggle between passing fees to the buyer or absorbing them into the ticket price.
            </div>
          </details>
          <details className="group border-b border-default cursor-pointer">
            <summary className="flex justify-between items-center py-6 font-headline-md text-headline-md list-none">
              Are there any monthly subscription costs?
              <span className="material-symbols-outlined transition-transform group-open:rotate-45">add</span>
            </summary>
            <div className="pb-6 font-body-md text-body-md text-text-muted">
              No. ravepass is 100% pay-as-you-go. If you don't sell tickets, you don't pay anything. Free events are completely free to list.
            </div>
          </details>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-32 mb-16 bg-on-background text-on-primary-container p-12 text-center border-4 border-primary">
        <h2 className="font-headline-xl text-headline-xl mb-6 uppercase text-white">Ready to rave?</h2>
        <p className="font-body-lg text-body-lg mb-10 opacity-90 max-w-xl mx-auto text-white/90">Join 5,000+ organizers worldwide who trust ravepass with their events.</p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link href="/signup" className="px-8 py-4 bg-primary text-white border-2 border-white font-button text-button uppercase tracking-widest hover:invert transition-all text-center inline-block">
            Start Hosting
          </Link>
        </div>
      </section>
    </main>
  );
}
