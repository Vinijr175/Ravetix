"use client";

import React from 'react';
import Link from 'next/link';

export default function BlogPage() {
  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-gutter pb-24">
      {/* Hero Section */}
      <section className="mt-16 mb-24 max-w-4xl">
        <h1 className="font-headline-xl text-headline-xl mb-6 tracking-tighter">Insights for the <br /><span className="text-primary">Next Generation</span> of Events.</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-8">
          Deep dives into event technology, community building, and the future of nightlife culture. Curated for organizers who push boundaries.
        </p>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          <span className="bg-primary text-white border-2 border-black px-4 py-1 font-label-caps text-label-caps uppercase whitespace-nowrap">All Posts</span>
          <span className="bg-surface-subtle text-on-surface border border-black px-4 py-1 font-label-caps text-label-caps uppercase whitespace-nowrap hover:bg-primary-fixed cursor-pointer transition-colors">Organizers</span>
          <span className="bg-surface-subtle text-on-surface border border-black px-4 py-1 font-label-caps text-label-caps uppercase whitespace-nowrap hover:bg-primary-fixed cursor-pointer transition-colors">Attendees</span>
          <span className="bg-surface-subtle text-on-surface border border-black px-4 py-1 font-label-caps text-label-caps uppercase whitespace-nowrap hover:bg-primary-fixed cursor-pointer transition-colors">Technology</span>
          <span className="bg-surface-subtle text-on-surface border border-black px-4 py-1 font-label-caps text-label-caps uppercase whitespace-nowrap hover:bg-primary-fixed cursor-pointer transition-colors">Culture</span>
        </div>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Featured Article */}
        <article className="md:col-span-8 group border-2 border-black bg-white overflow-hidden flex flex-col md:flex-row h-full transition-transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] duration-150">
          <div className="md:w-1/2 overflow-hidden h-64 md:h-full relative">
            <img 
              referrerPolicy="no-referrer"
              alt="Event Lighting" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyC5JOH87109MaNsTt36EKbqOp7-2zyS7C1Hr6ZtWeiHsISh6x2R_ccP3W6kt_11AYS0m78KjuTAZrh8v6M1uBRlBZsm_JPutFb5Jtn_0lJPqTjYv2weaOU7hWzOov2f2WtJZo71S4FKp39syUnc0xytZ09d63eQ5Yr69U2ZS5YpVl3Quewul0AAKl17LQMmi_otp72q7xthz16EGLhtmGjkc2hfmjR-TXAgRcCT0L2rcFEtoc4I1L4pe06vlx3myn8ZdwsiiB08A_"
            />
          </div>
          <div className="md:w-1/2 p-8 flex flex-col justify-between">
            <div>
              <div className="flex gap-2 mb-4">
                <span className="bg-primary text-white font-label-caps text-label-caps px-2 py-1 uppercase">Feature</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg mb-4 leading-tight group-hover:text-primary transition-colors">The Evolution of the Underground: How 2024 is Redefining DIY Spaces</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">Traditional venues are closing, but the spirit of the underground is more alive than ever through decentralized ticketing and secret locations.</p>
            </div>
            <div className="flex items-center justify-between border-t border-black pt-4">
              <span className="font-label-caps text-label-caps uppercase">12 Min Read</span>
              <div className="flex items-center gap-1 font-button text-button uppercase tracking-wider group-hover:gap-2 transition-all">
                Read More <span className="material-symbols-outlined !text-[18px]">arrow_forward</span>
              </div>
            </div>
          </div>
        </article>

        {/* Sidebar Card 1 */}
        <article className="md:col-span-4 group border-2 border-black bg-white overflow-hidden flex flex-col transition-transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] duration-150">
          <div className="h-48 overflow-hidden">
            <img 
              referrerPolicy="no-referrer"
              alt="DJ Tech" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcrsHNa0Ll12f2HP95CFrvguImSYP7X23t2rcYqp0TCipjopqy_aUiWEARE-LonXX4RhrNyq7PzsrQRvUJ0i3sSVlkeb2mEt-UTgh7beueeJcev3KS0Roj2g06WOnRn3JrpreihSQfU83ucNn1aTeOsEiJ9HJmB35o0CMNx9AIgJJkZ1Ab_-9-e_ryLFYM9A9N2kMQ5Y9rsTMSWpSviIXroXjScVH9lk8wK9k4QhR3BvEXIo5Xa6uK1yuncaIu3Y0F_x0pdDjSEvc8"
            />
          </div>
          <div className="p-6 flex flex-col flex-grow">
            <div className="mb-3">
              <span className="bg-surface-subtle text-on-surface border border-black px-2 py-0.5 font-label-caps text-label-caps uppercase">Technology</span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-3 group-hover:text-primary transition-colors">Leveraging NFC for Frictionless Entry</h3>
            <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">How organizers are cutting queue times by 40% using tap-to-entry tech.</p>
            <div className="mt-auto pt-4 border-t border-black flex justify-between items-center">
              <span className="font-label-caps text-label-caps uppercase">Mar 24, 2024</span>
              <span className="material-symbols-outlined">north_east</span>
            </div>
          </div>
        </article>

        {/* Small Cards Row */}
        <article className="md:col-span-4 group border-2 border-black bg-white overflow-hidden flex flex-col transition-transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] duration-150">
          <div className="p-6 flex flex-col h-full justify-between">
            <div>
              <div className="mb-3">
                <span className="bg-surface-subtle text-on-surface border border-black px-2 py-0.5 font-label-caps text-label-caps uppercase">Culture</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-3 group-hover:text-primary transition-colors">The "No-Photo" Policy Debate</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Why Berlin's club etiquette is spreading to global warehouse festivals.</p>
            </div>
            <div className="mt-6 pt-4 border-t border-black flex justify-between items-center">
              <span className="font-label-caps text-label-caps uppercase text-primary">Organizers</span>
              <span className="font-label-caps text-label-caps uppercase">5 Min</span>
            </div>
          </div>
        </article>

        <article className="md:col-span-4 group border-2 border-black bg-white overflow-hidden flex flex-col transition-transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] duration-150">
          <div className="p-6 flex flex-col h-full justify-between">
            <div>
              <div className="mb-3">
                <span className="bg-surface-subtle text-on-surface border border-black px-2 py-0.5 font-label-caps text-label-caps uppercase">Security</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-3 group-hover:text-primary transition-colors">Safer Spaces: A Digital Toolkit</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Resources for implementing harm reduction at your next multi-day event.</p>
            </div>
            <div className="mt-6 pt-4 border-t border-black flex justify-between items-center">
              <span className="font-label-caps text-label-caps uppercase text-primary">Attendees</span>
              <span className="font-label-caps text-label-caps uppercase">8 Min</span>
            </div>
          </div>
        </article>

        <article className="md:col-span-4 group border-2 border-black bg-white overflow-hidden flex flex-col transition-transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] duration-150">
          <div className="p-6 flex flex-col h-full justify-between">
            <div>
              <div className="mb-3">
                <span className="bg-surface-subtle text-on-surface border border-black px-2 py-0.5 font-label-caps text-label-caps uppercase">Finance</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-3 group-hover:text-primary transition-colors">Tiered Pricing Psychology</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Analyzing 10,000 events to find the sweet spot for ticket release cycles.</p>
            </div>
            <div className="mt-6 pt-4 border-t border-black flex justify-between items-center">
              <span className="font-label-caps text-label-caps uppercase text-primary">Organizers</span>
              <span className="font-label-caps text-label-caps uppercase">10 Min</span>
            </div>
          </div>
        </article>

        {/* Large Image Secondary */}
        <article className="md:col-span-12 group border-2 border-black bg-black text-white overflow-hidden flex flex-col md:flex-row h-[400px] transition-transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] duration-150">
          <div className="md:w-2/3 p-12 flex flex-col justify-center">
            <span className="text-primary font-label-caps text-label-caps uppercase mb-4 tracking-[0.2em]">Interviews</span>
            <h2 className="font-headline-xl text-headline-xl mb-6 leading-none">The Architect of Sound: <br />Designing for Acoustics.</h2>
            <p className="font-body-lg text-body-lg text-gray-400 mb-8 max-w-xl">We sit down with legendary sound engineer Marcus Vane to discuss why most festival sound systems fail and how to fix them.</p>
            <button className="w-fit bg-primary text-white border-2 border-white font-button text-button px-8 py-4 uppercase hover:invert transition-all">Read the Interview</button>
          </div>
          <div className="md:w-1/3 relative h-full">
            <img 
              referrerPolicy="no-referrer"
              alt="Audio Hardware" 
              className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCbV3eIwIHxrsp43xShp2bY18c2oHsTX6w6SzRofYtt3iZDm2lLNDJJvLwRDE_iYszSRIZ-mmgPODp8cT5YkgHnC0H4VUG1Ee26w7F1Rqyy6wfKxP9Sx3xnIHpcfQ7i-wjAjBRg31nCWhmeXKjwBD7ODVUo8Gw-4C55EvQw5t5DWAltpswd6p_FFUse_qcbsq89XfnREACYvQWb8xQQFJxwzrwuikd23XNFoOsqvJDUFnnnYWLZX8Jh3oTD55t8erEEELGbRtzCRZH"
            />
          </div>
        </article>
      </div>

      {/* Newsletter Subscription */}
      <section className="mt-24 p-12 bg-surface-subtle border-2 border-black flex flex-col items-center text-center">
        <h2 className="font-headline-lg text-headline-lg mb-4">Never Miss a Beat.</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mb-8 max-w-md">Join 5,000+ event professionals who receive our weekly breakdown of the event landscape.</p>
        <div className="flex flex-col md:flex-row gap-4 w-full max-w-lg">
          <input className="flex-grow bg-white border-2 border-black px-4 py-3 font-body-md focus:ring-0 focus:border-primary outline-none" placeholder="Email address" type="email" />
          <button className="bg-black text-white px-8 py-3 font-button text-button uppercase hover:bg-primary transition-colors">Subscribe</button>
        </div>
      </section>
    </main>
  );
}
