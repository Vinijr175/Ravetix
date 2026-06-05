"use client";

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function DashboardOverviewPage() {
  const { events } = useApp();

  // Calculate stats from live event list
  const totalRevenue = events.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalTicketsSold = events.reduce((acc, curr) => acc + curr.ticketsSold, 0);
  const liveEventsCount = events.filter(e => e.status === 'live').length;

  return (
    <>
      {/* Dashboard Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Dashboard Overview</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Welcome back, here's what's happening with your events today.</p>
        </div>
        <button 
          onClick={() => alert("Report exported successfully!")}
          className="flex items-center gap-xs font-label-md text-label-md border border-white px-md py-2 rounded-lg hover:bg-surface-container-high transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">file_download</span>
          Export Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-6">
        <div className="bg-surface-container p-md border border-outline-variant rounded-xl group hover:border-primary transition-colors duration-300">
          <div className="flex justify-between items-start mb-sm">
            <span className="material-symbols-outlined p-2 bg-surface-container-high rounded-lg text-primary">payments</span>
            <span className="text-green-400 font-label-sm text-label-sm flex items-center gap-0.5">+12.5% <span className="material-symbols-outlined text-[14px]">trending_up</span></span>
          </div>
          <p className="font-label-md text-label-md text-on-surface-variant">Total Revenue</p>
          <h2 className="font-headline-md text-headline-md font-bold mt-xs">
            ₦ {totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h2>
        </div>
        
        <div className="bg-surface-container p-md border border-outline-variant rounded-xl group hover:border-primary transition-colors duration-300">
          <div className="flex justify-between items-start mb-sm">
            <span className="material-symbols-outlined p-2 bg-surface-container-high rounded-lg text-primary">confirmation_number</span>
            <span className="text-green-400 font-label-sm text-label-sm flex items-center gap-0.5">+8.2% <span className="material-symbols-outlined text-[14px]">trending_up</span></span>
          </div>
          <p className="font-label-md text-label-md text-on-surface-variant">Total Tickets Sold</p>
          <h2 className="font-headline-md text-headline-md font-bold mt-xs">
            {totalTicketsSold.toLocaleString()}
          </h2>
        </div>

        <div className="bg-surface-container p-md border border-outline-variant rounded-xl group hover:border-primary transition-colors duration-300">
          <div className="flex justify-between items-start mb-sm">
            <span className="material-symbols-outlined p-2 bg-surface-container-high rounded-lg text-primary">visibility</span>
            <span className="text-primary font-label-sm text-label-sm flex items-center gap-0.5">{liveEventsCount} Live Events</span>
          </div>
          <p className="font-label-md text-label-md text-on-surface-variant">Page Views</p>
          <h2 className="font-headline-md text-headline-md font-bold mt-xs">45,102</h2>
        </div>
      </div>

      {/* Analytics & Recent Events Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Analytics Section */}
        <div className="lg:col-span-2 bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex flex-col justify-between">
          <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-high">
            <h3 className="font-headline-sm text-headline-sm flex items-center gap-sm">
              Real-time Analytics
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            </h3>
            <div className="flex gap-xs">
              <button className="font-label-sm text-label-sm px-sm py-1 bg-primary text-on-primary rounded-full">24h</button>
              <button className="font-label-sm text-label-sm px-sm py-1 hover:bg-surface-container-high rounded-full transition-colors">7d</button>
              <button className="font-label-sm text-label-sm px-sm py-1 hover:bg-surface-container-high rounded-full transition-colors">30d</button>
            </div>
          </div>
          
          <div className="flex-grow p-md min-h-[300px] relative chart-gradient flex items-end gap-2">
            {/* Simplified Visualization of Ticket Sales */}
            <div className="flex-grow flex items-end gap-2 h-full pt-md pb-8">
              <div className="flex-1 bg-outline-variant hover:bg-primary transition-all rounded-t-sm" style={{ height: "40%" }}></div>
              <div className="flex-1 bg-outline-variant hover:bg-primary transition-all rounded-t-sm" style={{ height: "35%" }}></div>
              <div className="flex-1 bg-outline-variant hover:bg-primary transition-all rounded-t-sm" style={{ height: "55%" }}></div>
              <div className="flex-1 bg-outline-variant hover:bg-primary transition-all rounded-t-sm" style={{ height: "70%" }}></div>
              <div className="flex-1 bg-outline-variant hover:bg-primary transition-all rounded-t-sm" style={{ height: "60%" }}></div>
              <div className="flex-1 bg-outline-variant hover:bg-primary transition-all rounded-t-sm" style={{ height: "85%" }}></div>
              <div className="flex-1 bg-primary rounded-t-sm animate-pulse" style={{ height: "95%" }}></div>
              <div className="flex-1 bg-outline-variant hover:bg-primary transition-all rounded-t-sm" style={{ height: "65%" }}></div>
              <div className="flex-1 bg-outline-variant hover:bg-primary transition-all rounded-t-sm" style={{ height: "40%" }}></div>
              <div className="flex-1 bg-outline-variant hover:bg-primary transition-all rounded-t-sm" style={{ height: "55%" }}></div>
              <div className="flex-1 bg-outline-variant hover:bg-primary transition-all rounded-t-sm" style={{ height: "75%" }}></div>
              <div className="flex-1 bg-outline-variant hover:bg-primary transition-all rounded-t-sm" style={{ height: "90%" }}></div>
            </div>
            
            {/* Axis Labels */}
            <div className="absolute bottom-md left-md right-md flex justify-between font-label-sm text-label-sm text-on-surface-variant pointer-events-none">
              <span>00:00</span>
              <span>06:00</span>
              <span>12:00</span>
              <span>18:00</span>
              <span>Current</span>
            </div>
          </div>
        </div>

        {/* Recent Events Section */}
        <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex flex-col">
          <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-high">
            <h3 className="font-headline-sm text-headline-sm">Recent Events</h3>
            <Link className="font-label-sm text-label-sm text-primary hover:underline" href="/dashboard/events">View All</Link>
          </div>
          
          <div className="flex-1 divide-y divide-outline-variant">
            {events.slice(0, 3).map(event => (
              <Link 
                key={event.id}
                href={`/dashboard/events`}
                className="p-md flex gap-sm items-center hover:bg-surface-container-high transition-colors cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-lg bg-surface-container-highest overflow-hidden shrink-0 border border-outline-variant">
                  <img 
                    referrerPolicy="no-referrer"
                    alt={event.title} 
                    className="w-full h-full object-cover" 
                    src={event.image}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body-md text-body-md font-bold truncate group-hover:text-primary transition-colors text-on-surface">{event.title}</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">{event.location.split(',')[0]} • {event.date.split(',')[0]}</p>
                </div>
                <span className={`px-2 py-0.5 rounded font-label-sm text-label-sm border uppercase ${
                  event.status === 'live' 
                    ? 'bg-primary/10 text-primary border-primary/20' 
                    : event.status === 'draft' 
                      ? 'bg-surface-container-highest text-on-surface-variant border-outline-variant' 
                      : 'bg-secondary-container text-on-secondary-container border-outline-variant'
                }`}>
                  {event.status}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
