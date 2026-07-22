"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const { user, logoutUser } = useApp();

  const handleLogout = () => {
    logoutUser();
    router.push('/');
  };

  // Protect organizer dashboard
  useEffect(() => {
    if (!user.isLoggedIn) {
      router.replace("/login");
      return;
    }
    if (user.role !== "organizer") {
      router.replace("/");
    }
  }, [user.isLoggedIn, user.role, router]);

  // Prevent dashboard content from showing before redirect
  if (!user.isLoggedIn || user.role !== "organizer") {
    return null;
  }

  const menuItems = [
    { name: "Overview", href: "/dashboard", icon: "dashboard" },
    { name: "My Events", href: "/dashboard/events", icon: "event" },
    { name: "Analytics", href: "/dashboard/analytics", icon: "analytics" },
    { name: "Payouts", href: "/dashboard/payouts", icon: "payments" },
  ];

  return (
    <div className="theme-dark bg-background text-on-surface font-body-md selection:bg-primary selection:text-on-primary min-h-screen flex antialiased">

      {/* Sidebar */}
      <aside className="flex flex-col h-screen fixed left-0 top-0 w-64 border-r border-outline-variant bg-surface z-40">

        <div className="p-md">
          <Link
            href="/"
            className="font-headline-md text-headline-md font-bold text-primary block"
          >
            Ravepass
          </Link>

          <p className="font-label-md text-label-md text-on-surface-variant">
            Organizer Portal
          </p>
        </div>


        <nav className="flex-grow px-sm mt-md space-y-xs">

          {menuItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-sm px-md py-sm transition-colors duration-200 cursor-pointer active:opacity-80 font-body-md text-body-md rounded ${
                  isActive
                    ? "text-primary font-bold border-r-2 border-primary bg-surface-container-high"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
                }`}
              >

                <span className="material-symbols-outlined">
                  {item.icon}
                </span>

                <span>{item.name}</span>

              </Link>
            );
          })}


          <button
            onClick={handleLogout}
            className="flex items-center gap-sm px-md py-sm transition-colors duration-200 cursor-pointer text-on-surface-variant hover:text-primary hover:bg-surface-container-high font-body-md text-body-md text-left w-full rounded mt-8"
          >

            <span className="material-symbols-outlined">
              logout
            </span>

            <span>
              Log Out
            </span>

          </button>


        </nav>


        {/* Organizer Profile */}

        <div className="p-md border-t border-outline-variant flex items-center gap-sm mt-auto bg-surface-container-low">

          <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant">

            <img
              referrerPolicy="no-referrer"
              alt="Organizer Profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC92wlMa4BDxsSq1VZaRkS_xfZhdbyfbfr2RC6m-3qiklcey7Hu9MOsLf6_avwe-xbGzmJBE-vGXojIo2bBCVV4YNaAY406gFRaEZYMv9GRwV39L0ClXWK2ujvOjLofocjls2Gt0VzyMOpL3XCaJfdvAQYkDLHnJ2v2rXkIvZHp8awhEFm0bGj8-6i4UyuTg5Mlk8nupSKABm6okR6lUmcMjtoU4kz5UW1lpNs4F18_zB4Rj_3vCzksiG72xWFG74es8UDaiI9aTYCr"
            />

          </div>


          <div className="flex-1 min-w-0">

            <p className="font-label-md text-label-md font-bold truncate text-on-surface">
              {user.name}
            </p>

            <p className="font-label-sm text-label-sm text-on-surface-variant truncate">
              Organizer
            </p>

          </div>


        </div>


      </aside>



      {/* Main Content */}

      <div className="ml-64 w-[calc(100%-16rem)] flex flex-col min-h-screen">


        <header className="flex items-center justify-between px-md w-full h-16 border-b border-outline-variant bg-surface sticky top-0 z-50">


          <div className="flex-1 max-w-xl">

            <div className="relative group">

              <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant">
                search
              </span>


              <input
                className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-2 pl-10 pr-md font-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary transition-all outline-none"
                placeholder="Search events, orders, or data..."
                type="text"
              />

            </div>

          </div>



          <div className="flex items-center gap-md">


            <button className="relative p-2 hover:text-primary transition-colors">

              <span className="material-symbols-outlined">
                notifications
              </span>

              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>

            </button>



            <button className="p-2 hover:text-primary transition-colors">

              <span className="material-symbols-outlined">
                help
              </span>

            </button>



            <div className="h-6 w-[1px] bg-outline-variant mx-sm"></div>



            <Link
              href="/host"
              className="bg-primary text-on-primary font-label-md px-md py-2 rounded-lg hover:brightness-110 transition-all flex items-center gap-xs text-white"
            >

              <span className="material-symbols-outlined text-[18px]">
                add
              </span>

              Create New Event

            </Link>


          </div>


        </header>



        <main className="flex-grow p-md space-y-md">

          {children}

        </main>



        <footer className="flex justify-between items-center px-md py-md border-t border-outline-variant bg-surface-container-lowest mt-auto w-full">

          <p className="font-label-md text-label-md text-on-surface-variant">
            © 2026 Ravepass. All rights reserved.
          </p>


          <div className="flex gap-md">

            <a className="font-label-md text-label-md text-on-surface-variant hover:text-primary underline">
              Terms
            </a>

            <a className="font-label-md text-label-md text-on-surface-variant hover:text-primary underline">
              Privacy
            </a>

            <a className="font-label-md text-label-md text-on-surface-variant hover:text-primary underline">
              Support
            </a>

          </div>


        </footer>


      </div>


    </div>
  );
}