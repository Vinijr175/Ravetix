"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function StitchMockupsPage() {
  const mockups = [
    { id: "ravepass_discover_events", name: "Discover Events", path: "/stitch/ravepass_discover_events.png", route: "/", desc: "The homepage showing event cards, category tab filter, search bar, and hero banner." },
    { id: "midnight_summer_fest_ravepass_naira_fix", name: "Event Details", path: "/stitch/midnight_summer_fest_ravepass_naira_fix.png", route: "/events/midnight-summer-fest", desc: "Detailed information for an event listing along with ticket quantity increments." },
    { id: "checkout_ravepass_naira", name: "Ticket Checkout", path: "/stitch/checkout_ravepass_naira.png", route: "/checkout", desc: "Multi-step cart verification, attendee info input form, and receipt." },
    { id: "dashboard_ravepass", name: "Dashboard Overview", path: "/stitch/dashboard_ravepass.png", route: "/dashboard", desc: "Promoter overview dashboard tracking metrics, currencies split, and table data." },
    { id: "events_ravepass", name: "Manage Events", path: "/stitch/events_ravepass.png", route: "/dashboard/events", desc: "Organizer portal list to filter, edit, or launch tickets." },
    { id: "analytics_ravepass", name: "Analytics Portal", path: "/stitch/analytics_ravepass.png", route: "/dashboard/analytics", desc: "Bar graphs tracking weekly ticket orders and conversion rates." },
    { id: "payouts_ravepass", name: "Payouts Register", path: "/stitch/payouts_ravepass.png", route: "/dashboard/payouts", desc: "NUBAN account settings and cashout payouts logs." },
    { id: "host_an_event_ravepass", name: "Host Event Form", path: "/stitch/host_an_event_ravepass.png", route: "/host", desc: "Detailed form creator to launch draft listings instantly." },
    { id: "how_it_works_ravepass", name: "How It Works", path: "/stitch/how_it_works_ravepass.png", route: "/how-it-works", desc: "Three step flowchart visual for ticket buyers." },
    { id: "about_us_ravepass", name: "About Us Editorial", path: "/stitch/about_us_ravepass.png", route: "/about", desc: "Core vision and branding details for Ravepass." },
    { id: "pricing_ravepass", name: "Pricing Schemes", path: "/stitch/pricing_ravepass.png", route: "/pricing", desc: "Commission breakdowns for ticket buyers vs promoters." },
    { id: "blog_ravepass", name: "Blog Content", path: "/stitch/blog_ravepass.png", route: "/blog", desc: "List of interviews and club culture articles." },
    { id: "login_alternative_ravepass", name: "User Login", path: "/stitch/login_alternative_ravepass.png", route: "/login", desc: "Minimalist prompt card to authenticate accounts." },
    { id: "sign_up_alternative_ravepass", name: "User Registration", path: "/stitch/sign_up_alternative_ravepass.png", route: "/signup", desc: "New promoter sign up layout." }
  ];

  const [activeMock, setActiveMock] = useState(mockups[0]);

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-lg gap-md border-b border-outline-variant/30 pb-4">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Stitch Designs Gallery</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">View the original layout mockups exported directly from your Stitch folder.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Mockups selector sidebar */}
        <div className="lg:col-span-3 border border-outline-variant bg-surface-container rounded-xl overflow-hidden max-h-[calc(100vh-12rem)] overflow-y-auto">
          <div className="p-sm bg-surface-container-high border-b border-outline-variant text-[11px] font-label-caps text-on-surface-variant">
            SELECT SCREEN DESIGN
          </div>
          <div className="flex flex-col">
            {mockups.map(mock => (
              <button
                key={mock.id}
                onClick={() => setActiveMock(mock)}
                className={`text-left px-md py-sm border-b border-outline-variant/30 font-body-md text-body-md transition-colors ${
                  activeMock.id === mock.id
                    ? 'bg-primary text-on-primary-container font-bold'
                    : 'text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {mock.name}
              </button>
            ))}
          </div>
        </div>

        {/* Mockup viewer panel */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          <div className="border border-outline-variant p-6 bg-surface-container rounded-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-md border-b border-outline-variant/30 pb-4 mb-4">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">{activeMock.name} Mockup</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">{activeMock.desc}</p>
              </div>
              <Link
                href={activeMock.route}
                className="bg-primary text-on-primary-container px-5 py-2.5 rounded font-button text-button hover:opacity-90 active:scale-95 transition-all inline-flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">launch</span>
                View Live Page
              </Link>
            </div>

            {/* Design rendering */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex justify-center overflow-x-auto max-h-[70vh] overflow-y-auto">
              <img referrerPolicy="no-referrer" src={activeMock.path}
                alt={activeMock.name}
                className="max-w-full h-auto border border-outline-variant"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1594732806294-0a3eb26c117b?auto=format&fit=crop&q=80&w=800";
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
