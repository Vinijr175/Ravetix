"use client";

import React from 'react';
import { useApp } from '@/context/AppContext';

export default function DashboardAnalyticsPage() {
  const { events } = useApp();

  // Aggregate values
  const totalRevenue = events.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalTicketsSold = events.reduce((acc, curr) => acc + curr.ticketsSold, 0);

  return (
    <>
      {/* Page Title & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-6">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Lagos Soundcity 2024</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Performance metrics for Nov 14 - Nov 28</p>
        </div>
        <div className="flex items-center gap-sm">
          <button className="flex items-center gap-xs px-md py-2 border border-outline-variant rounded-lg font-label-md text-label-md hover:bg-surface-container transition-colors">
            <span className="material-symbols-outlined">calendar_today</span>
            Last 14 Days
          </button>
          <button 
            onClick={() => alert("Report exported successfully!")}
            className="flex items-center gap-xs px-md py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity text-white"
          >
            <span className="material-symbols-outlined">download</span>
            Export Report
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter mb-6">
        <div className="bg-surface-container border border-outline-variant p-md rounded-xl">
          <div className="flex justify-between items-start mb-sm">
            <p className="font-label-md text-label-md text-on-surface-variant">Total Revenue</p>
            <span className="text-primary material-symbols-outlined">payments</span>
          </div>
          <p className="font-headline-md text-headline-md text-on-surface">₦ {totalRevenue.toLocaleString()}</p>
          <p className="font-label-sm text-label-sm text-primary mt-xs flex items-center gap-xs">
            <span className="material-symbols-outlined !text-[12px]">trending_up</span> +12.5% from last week
          </p>
        </div>
        
        <div className="bg-surface-container border border-outline-variant p-md rounded-xl">
          <div className="flex justify-between items-start mb-sm">
            <p className="font-label-md text-label-md text-on-surface-variant">Tickets Sold</p>
            <span className="text-primary material-symbols-outlined">confirmation_number</span>
          </div>
          <p className="font-headline-md text-headline-md text-on-surface">{totalTicketsSold.toLocaleString()}</p>
          <p className="font-label-sm text-label-sm text-primary mt-xs flex items-center gap-xs">
            <span className="material-symbols-outlined !text-[12px]">trending_up</span> 85% of capacity
          </p>
        </div>

        <div className="bg-surface-container border border-outline-variant p-md rounded-xl">
          <div className="flex justify-between items-start mb-sm">
            <p className="font-label-md text-label-md text-on-surface-variant">Conversion Rate</p>
            <span className="text-primary material-symbols-outlined">shopping_cart_checkout</span>
          </div>
          <p className="font-headline-md text-headline-md text-on-surface">4.8%</p>
          <p className="font-label-sm text-label-sm text-error mt-xs flex items-center gap-xs text-red-400">
            <span className="material-symbols-outlined !text-[12px]">trending_down</span> -0.3% from last week
          </p>
        </div>

        <div className="bg-surface-container border border-outline-variant p-md rounded-xl">
          <div className="flex justify-between items-start mb-sm">
            <p className="font-label-md text-label-md text-on-surface-variant">Total Views</p>
            <span className="text-primary material-symbols-outlined">visibility</span>
          </div>
          <p className="font-headline-md text-headline-md text-on-surface">38,500</p>
          <p className="font-label-sm text-label-sm text-primary mt-xs flex items-center gap-xs">
            <span className="material-symbols-outlined !text-[12px]">trending_up</span> +22% organic growth
          </p>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="bento-grid">
        {/* Ticket Sales Bar Chart */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container border border-outline-variant p-md rounded-xl flex flex-col justify-between">
          <div className="flex justify-between items-center mb-md">
            <h3 className="font-headline-sm text-headline-sm">Sales Velocity</h3>
            <div className="flex gap-xs">
              <span className="flex items-center gap-xs font-label-md text-label-md text-on-surface-variant"><span className="w-2 h-2 rounded-full bg-primary"></span> VIP</span>
              <span className="flex items-center gap-xs font-label-md text-label-md text-on-surface-variant"><span className="w-2 h-2 rounded-full bg-outline-variant"></span> General</span>
            </div>
          </div>
          <div className="h-64 flex items-end justify-between gap-xs border-b border-outline-variant pb-xs">
            <div className="flex-1 flex flex-col items-center group relative">
              <div className="w-full flex flex-col justify-end gap-1 h-full">
                <div className="w-full bg-primary rounded-t-xs" style={{ height: "40%" }}></div>
                <div className="w-full bg-outline-variant rounded-t-xs" style={{ height: "20%" }}></div>
              </div>
              <span className="mt-2 font-label-sm text-label-sm text-on-surface-variant">Mon</span>
            </div>
            <div className="flex-1 flex flex-col items-center group relative">
              <div className="w-full flex flex-col justify-end gap-1 h-full">
                <div className="w-full bg-primary rounded-t-xs" style={{ height: "55%" }}></div>
                <div className="w-full bg-outline-variant rounded-t-xs" style={{ height: "30%" }}></div>
              </div>
              <span className="mt-2 font-label-sm text-label-sm text-on-surface-variant">Tue</span>
            </div>
            <div className="flex-1 flex flex-col items-center group relative">
              <div className="w-full flex flex-col justify-end gap-1 h-full">
                <div className="w-full bg-primary rounded-t-xs" style={{ height: "45%" }}></div>
                <div className="w-full bg-outline-variant rounded-t-xs" style={{ height: "35%" }}></div>
              </div>
              <span className="mt-2 font-label-sm text-label-sm text-on-surface-variant">Wed</span>
            </div>
            <div className="flex-1 flex flex-col items-center group relative">
              <div className="w-full flex flex-col justify-end gap-1 h-full">
                <div className="w-full bg-primary rounded-t-xs" style={{ height: "70%" }}></div>
                <div className="w-full bg-outline-variant rounded-t-xs" style={{ height: "40%" }}></div>
              </div>
              <span className="mt-2 font-label-sm text-label-sm text-on-surface-variant">Thu</span>
            </div>
            <div className="flex-1 flex flex-col items-center group relative">
              <div className="w-full flex flex-col justify-end gap-1 h-full">
                <div className="w-full bg-primary rounded-t-xs" style={{ height: "85%" }}></div>
                <div className="w-full bg-outline-variant rounded-t-xs" style={{ height: "50%" }}></div>
              </div>
              <span className="mt-2 font-label-sm text-label-sm text-on-surface-variant">Fri</span>
            </div>
            <div className="flex-1 flex flex-col items-center group relative">
              <div className="w-full flex flex-col justify-end gap-1 h-full">
                <div className="w-full bg-primary rounded-t-xs" style={{ height: "95%" }}></div>
                <div className="w-full bg-outline-variant rounded-t-xs" style={{ height: "60%" }}></div>
              </div>
              <span className="mt-2 font-label-sm text-label-sm text-on-surface-variant">Sat</span>
            </div>
            <div className="flex-1 flex flex-col items-center group relative">
              <div className="w-full flex flex-col justify-end gap-1 h-full">
                <div className="w-full bg-primary rounded-t-xs" style={{ height: "60%" }}></div>
                <div className="w-full bg-outline-variant rounded-t-xs" style={{ height: "30%" }}></div>
              </div>
              <span className="mt-2 font-label-sm text-label-sm text-on-surface-variant">Sun</span>
            </div>
          </div>
        </div>

        {/* Marketing Sources */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container border border-outline-variant p-md rounded-xl flex flex-col justify-between">
          <h3 className="font-headline-sm text-headline-sm mb-md">Marketing Source</h3>
          <div className="space-y-md">
            <div className="space-y-xs">
              <div className="flex justify-between text-label-md font-label-md">
                <span className="text-on-surface">Instagram Ad</span>
                <span className="text-on-surface-variant">42% (₦1.78M)</span>
              </div>
              <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[42%]"></div>
              </div>
            </div>
            <div className="space-y-xs">
              <div className="flex justify-between text-label-md font-label-md">
                <span className="text-on-surface">Direct Link</span>
                <span className="text-on-surface-variant">28% (₦1.19M)</span>
              </div>
              <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[28%]"></div>
              </div>
            </div>
            <div className="space-y-xs">
              <div className="flex justify-between text-label-md font-label-md">
                <span className="text-on-surface">Twitter (X)</span>
                <span className="text-on-surface-variant">15% (₦637k)</span>
              </div>
              <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[15%]"></div>
              </div>
            </div>
            <div className="space-y-xs">
              <div className="flex justify-between text-label-md font-label-md">
                <span className="text-on-surface">Referral Partner</span>
                <span className="text-on-surface-variant">10% (₦425k)</span>
              </div>
              <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[10%]"></div>
              </div>
            </div>
          </div>
          <button className="w-full mt-md py-2 border border-outline-variant rounded-lg font-label-md text-label-md hover:bg-surface-container-high transition-colors">View Tracking Links</button>
        </div>

        {/* Geographic Demographics */}
        <div className="col-span-12 lg:col-span-7 bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex flex-col justify-between">
          <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-high">
            <h3 className="font-headline-sm text-headline-sm">Attendee Origin</h3>
            <div className="flex items-center gap-xs font-label-md text-label-md text-primary font-bold">
              <span className="material-symbols-outlined text-[16px]">location_on</span> Lagos, Nigeria
            </div>
          </div>
          
          <div className="h-80 relative bg-surface-container-low">
            <div className="absolute inset-0 grayscale opacity-40 mix-blend-overlay">
              <img 
                referrerPolicy="no-referrer"
                alt="Map of Lagos" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVm1-x-9ABR0XmIgWL4pwibj8jwid4xpTUL2lczzauk9V7GKqb7wtCRKj82F_sFJr30BpY-COGtgGDvGUf1SpIlYCO2V1s8mkjbtrpGCdP1YmSikgJCF5sYneUbSqx_2JlfRjt5MftzkHc5LPqbiEUx8VWp0uKfJPck44YZCJirqniak29maXQUHeF3aj6Q3MEQCe9__wQSNQD88nvH93kC7cq3QZs7XOxCiLxacef52119gyw5oyiG93Eb74eeyQEB2VVEVTL9xKv"
              />
            </div>
            <div className="absolute inset-0 p-md flex flex-col justify-end">
              <div className="grid grid-cols-3 gap-md">
                <div className="bg-background/80 backdrop-blur-md p-sm border border-outline-variant rounded-lg">
                  <p className="font-label-sm text-label-sm text-on-surface-variant uppercase">Ikeja</p>
                  <p className="font-headline-sm text-headline-sm">45%</p>
                </div>
                <div className="bg-background/80 backdrop-blur-md p-sm border border-outline-variant rounded-lg">
                  <p className="font-label-sm text-label-sm text-on-surface-variant uppercase">Lekki</p>
                  <p className="font-headline-sm text-headline-sm">32%</p>
                </div>
                <div className="bg-background/80 backdrop-blur-md p-sm border border-outline-variant rounded-lg">
                  <p className="font-label-sm text-label-sm text-on-surface-variant uppercase">Surulere</p>
                  <p className="font-headline-sm text-headline-sm">18%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Device & Platform Demographics */}
        <div className="col-span-12 lg:col-span-5 bg-surface-container border border-outline-variant p-md rounded-xl">
          <h3 className="font-headline-sm text-headline-sm mb-md">Device Analytics</h3>
          <div className="flex flex-col h-full justify-between pb-md">
            <div className="flex items-center justify-center py-lg relative">
              <div className="w-40 h-40 rounded-full border-[12px] border-primary border-r-outline-variant border-b-outline-variant rotate-45"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="font-headline-md text-headline-md">74%</p>
                <p className="font-label-sm text-label-sm text-on-surface-variant">Mobile</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-md pt-md border-t border-outline-variant">
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary">smartphone</span>
                <div>
                  <p className="font-label-md text-label-md">iOS</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">42% (773 sales)</p>
                </div>
              </div>
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary">android</span>
                <div>
                  <p className="font-label-md text-label-md">Android</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">32% (589 sales)</p>
                </div>
              </div>
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-on-surface-variant">laptop_mac</span>
                <div>
                  <p className="font-label-md text-label-md">Desktop</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">21% (386 sales)</p>
                </div>
              </div>
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-on-surface-variant">tablet</span>
                <div>
                  <p className="font-label-md text-label-md">Tablet</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">5% (92 sales)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
