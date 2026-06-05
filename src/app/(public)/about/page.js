"use client";

import React from 'react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="max-w-container-max mx-auto px-gutter mb-24">
      {/* Hero Section */}
      <header className="mt-24 mb-32 max-w-3xl">
        <h1 className="font-headline-xl text-headline-xl mb-8">We believe access to live experiences should be effortless.</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          ravepass was founded on a simple realization: the tools meant to connect us to culture were actually getting in the way. We’re stripping back the noise to build a platform that prioritizes the event, not the transaction.
        </p>
      </header>

      {/* Story Section: Brutalist Text Block */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-32 transition-all duration-500">
        <div className="md:col-span-5">
          <h2 className="font-headline-lg text-headline-lg md:sticky md:top-32">Our Story</h2>
        </div>
        <div className="md:col-span-7 border-l-2 border-default pl-8 md:pl-16 flex flex-col gap-12">
          <div className="space-y-4">
            <span className="font-label-caps text-label-caps text-primary">2022 — THE SPARK</span>
            <p className="font-body-md text-body-md">In an era of dynamic pricing and hidden fees, we saw a gap. Smaller venues and independent promoters were struggling with complex legacy systems, while fans were tired of the "pay-to-play" nature of modern ticketing.</p>
          </div>
          <div className="space-y-4">
            <span className="font-label-caps text-label-caps text-primary">2023 — THE ARCHITECTURE</span>
            <p className="font-body-md text-body-md">We spent a year in the field, talking to floor managers, DJs, and regular attendees. The feedback was unanimous: "Make it disappear." We designed ravepass to be invisible—a fast, secure, and starkly honest layer between you and the dancefloor.</p>
          </div>
          <div className="space-y-4">
            <span className="font-label-caps text-label-caps text-primary">PRESENT — THE MISSION</span>
            <p className="font-body-md text-body-md">Today, ravepass powers thousands of events monthly. We remain a small, dedicated team of engineers and event lovers obsessed with the friction-free exchange of digital keys to physical spaces.</p>
          </div>
        </div>
      </section>

      {/* Visual Intermission */}
      <section className="mb-32">
        <div className="w-full aspect-[21/9] border-2 border-default bg-surface-container-high overflow-hidden">
          <img 
            referrerPolicy="no-referrer"
            alt="Minimalist event crowd" 
            className="w-full h-full object-cover grayscale contrast-125" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuSY834SGIM5ND-uvY_bImz51wo_aq0bcby7IcRjIUHEGusjcrGl84lg24t-HjJz1KZxnpRghXYjQTsGrp29a_JYdwtsli0CaAh4y_85zOTQoUd_Qz9sBIcjcFuUdZnS7xqt8Djd6jWOzqoQW2SI8Tgjn8owXfpfMeiXU_QCyqFgzdWmXyEDoO_1tYzw8VJ_pagRFdfG6tubrsZNuHNNV6zOC9qymsUfuC8SP0mJO5WzOZ0wCvpidH2udo9cK8kVNO7LDtD2uwhz9n"
          />
        </div>
      </section>

      {/* Mission Statement: Centered Focus */}
      <section className="mb-32 py-24 border-y-2 border-default flex flex-col items-center text-center">
        <span className="font-label-caps text-label-caps mb-6 text-on-surface-variant">MISSION STATEMENT</span>
        <blockquote className="font-headline-xl text-headline-xl max-w-4xl italic">
          "To eliminate every barrier between human curiosity and shared experience."
        </blockquote>
      </section>

      {/* Values: Bento Grid Layout */}
      <section className="mb-32">
        <h2 className="font-headline-lg text-headline-lg mb-12">How we work</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Value 1 */}
          <div className="border-2 border-default p-8 flex flex-col gap-12 group hover:bg-primary transition-colors duration-300">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-4xl group-hover:text-on-primary">visibility_off</span>
              <span className="font-label-caps text-label-caps group-hover:text-on-primary">01</span>
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md mb-4 group-hover:text-on-primary">Radical Clarity</h3>
              <p className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-primary">No dark patterns. No hidden fees. Every interaction on ravepass is designed for immediate understanding.</p>
            </div>
          </div>
          {/* Value 2 */}
          <div className="border-2 border-default p-8 flex flex-col gap-12 group hover:bg-primary transition-colors duration-300">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-4xl group-hover:text-on-primary">speed</span>
              <span className="font-label-caps text-label-caps group-hover:text-on-primary">02</span>
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md mb-4 group-hover:text-on-primary">Purposeful Speed</h3>
              <p className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-primary">Checkout in three clicks. Gate scans in under a second. We value your time above our metrics.</p>
            </div>
          </div>
          {/* Value 3 */}
          <div className="border-2 border-default p-8 flex flex-col gap-12 group hover:bg-primary transition-colors duration-300">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-4xl group-hover:text-on-primary">architecture</span>
              <span className="font-label-caps text-label-caps group-hover:text-on-primary">03</span>
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md mb-4 group-hover:text-on-primary">Brutal Sincerity</h3>
              <p className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-primary">We build tools that work reliably under pressure. No fluff, just robust engineering.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="mb-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <h2 className="font-headline-lg text-headline-lg">The Founders</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">A small team of decentralization advocates, event promoters, and design purists.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <div className="group">
            <div className="aspect-square border-2 border-default bg-surface-container mb-6 overflow-hidden">
              <img 
                referrerPolicy="no-referrer"
                alt="Founder 1" 
                className="w-full h-full object-cover grayscale transition-transform duration-500 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWN9lQ1TkLgr7DrWZdAZHBPl3AIdOEXWebrkKRa0epqajuY4R8Y1vIiesnhjW9GzMCRoOftirzCopeej94DvJKIe5iyMPwTgO6-9MbTX10xYz8ItL2dEJ2Y_yDGf9qUgJJAWRkmZuk7nxoZmwt4WkFBgJRUV_D_cjWwAGu-zxMfzfjy6CZEHB9deZ5To6GJwXTNoAwOxrBHxh7Ojsn17BWn3W7CU-AF_CrdoOK8h0I6_D3WKcE1yZ4y492x3w7ii0iqKc56oFtJgOh"
              />
            </div>
            <h4 className="font-headline-md text-headline-md">Marcus Thorne</h4>
            <p className="font-label-caps text-label-caps text-primary mb-4">ENGINEERING</p>
            <p className="font-body-md text-body-md text-on-surface-variant">Former infrastructure lead specializing in low-latency transaction systems.</p>
          </div>
          <div className="group">
            <div className="aspect-square border-2 border-default bg-surface-container mb-6 overflow-hidden">
              <img 
                referrerPolicy="no-referrer"
                alt="Founder 2" 
                className="w-full h-full object-cover grayscale transition-transform duration-500 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBe2c93nSjFzPkYehMjQ_HFtx3h6sODFby_86G0XXhpW8zoHlioXjxd02mb6fEIaptJXYMY8W4ZYb1PcgY5VctzyiPeri1e3fp0W7dSARffXTBSDV2cIdGhTOtv1_rbe8B5oaFPmIYkurKUeOBFp6GQUBlh6fKO9QEqrf2QTuxkrwpcivzHBsvRs_BBzEtRIaFESLNgfFCR3EtkHIfRz7Lo33TFoxSnabjncLBstQ2brPjHoclsKkFH2kMybH_dwcFz8-qPOmCvtGQX"
              />
            </div>
            <h4 className="font-headline-md text-headline-md">Elena Voss</h4>
            <p className="font-label-caps text-label-caps text-primary mb-4">PRODUCT DESIGN</p>
            <p className="font-body-md text-body-md text-on-surface-variant">Award-winning minimalist designer focused on cognitive-load reduction.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary p-12 md:p-24 text-on-primary text-center flex flex-col items-center border-2 border-default">
        <h2 className="font-headline-xl text-headline-xl mb-8">Ready to host something real?</h2>
        <p className="font-body-lg text-body-lg mb-12 max-w-xl">Join the community of promoters choosing clarity over complexity. Setting up your first event takes less than five minutes.</p>
        <div className="flex flex-col md:flex-row gap-6">
          <Link href="/signup" className="font-button text-button bg-on-primary text-primary px-12 py-4 border-2 border-default hover:bg-surface-subtle transition-all uppercase text-center inline-block">
            Get Started
          </Link>
          <Link href="/pricing" className="font-button text-button bg-transparent text-on-primary px-12 py-4 border-2 border-on-primary hover:bg-on-primary hover:text-primary transition-all uppercase text-center inline-block">
            View Pricing
          </Link>
        </div>
      </section>
    </main>
  );
}
