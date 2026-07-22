"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';

export default function PublicLayout({ children }) {
  const { searchQuery, setSearchQuery, user, logoutUser } = useApp();
  const pathname = usePathname();

  const isOrganizer = user?.role === "organizer";

  return (
    <div className="theme-light min-h-screen bg-surface text-on-surface flex flex-col antialiased">

      <nav className="w-full top-0 sticky z-50 bg-surface border-b border-default">

        <div className="flex justify-between items-center px-gutter py-4 max-w-container-max mx-auto">

          <div className="flex items-center gap-8">

            <Link 
              className="font-headline-md text-headline-md font-black tracking-tighter text-on-surface" 
              href="/"
            >
              ravepass
            </Link>


            <div className="hidden md:flex items-center bg-surface-subtle border border-default px-4 py-2 w-80">

              <span className="material-symbols-outlined text-text-muted text-[20px] mr-2">
                search
              </span>

              <input
                className="bg-transparent border-none focus:ring-0 text-body-md w-full placeholder:text-text-muted outline-none"
                placeholder="Search events..."
                type="text"
                value={searchQuery}
                onChange={(e)=>setSearchQuery(e.target.value)}
              />

            </div>

          </div>



          <div className="flex items-center gap-6">


            <div className="hidden lg:flex items-center gap-6">


              <Link
                className={`font-body-md text-body-md transition-colors duration-200 ${
                  pathname === '/discover' || pathname === '/'
                  ? 'text-primary font-bold border-b-2 border-primary pb-1'
                  : 'text-on-surface hover:text-primary'
                }`}
                href="/discover"
              >
                Discover
              </Link>



              {isOrganizer && (
                <Link
                  className={`font-body-md text-body-md transition-colors duration-200 ${
                    pathname === '/host'
                    ? 'text-primary font-bold border-b-2 border-primary pb-1'
                    : 'text-on-surface hover:text-primary'
                  }`}
                  href="/host"
                >
                  Host an Event
                </Link>
              )}

              {user.isLoggedIn && !isOrganizer && (
                <Link
                  className={`font-body-md text-body-md transition-colors duration-200 ${
                    pathname.startsWith('/account')
                    ? 'text-primary font-bold border-b-2 border-primary pb-1'
                    : 'text-on-surface hover:text-primary'
                  }`}
                  href="/account/tickets"
                >
                  My Tickets
                </Link>
              )}



              <Link
                className={`font-body-md text-body-md transition-colors duration-200 ${
                  pathname === '/about'
                  ? 'text-primary font-bold border-b-2 border-primary pb-1'
                  : 'text-on-surface hover:text-primary'
                }`}
                href="/about"
              >
                About
              </Link>



              <Link
                className={`font-body-md text-body-md transition-colors duration-200 ${
                  pathname === '/pricing'
                  ? 'text-primary font-bold border-b-2 border-primary pb-1'
                  : 'text-on-surface hover:text-primary'
                }`}
                href="/pricing"
              >
                Pricing
              </Link>



              <Link
                className={`font-body-md text-body-md transition-colors duration-200 ${
                  pathname === '/blog'
                  ? 'text-primary font-bold border-b-2 border-primary pb-1'
                  : 'text-on-surface hover:text-primary'
                }`}
                href="/blog"
              >
                Blog
              </Link>


            </div>




            <div className="flex items-center gap-3">


              {user.isLoggedIn ? (

                <div className="flex items-center gap-4">


                  {isOrganizer && (

                    <Link
                      href="/dashboard"
                      className="font-button text-button text-primary hover:underline transition-colors uppercase"
                    >
                      Dashboard
                    </Link>

                  )}




                  <button
                    onClick={logoutUser}
                    className="font-button text-button px-4 py-2 text-on-surface hover:text-primary transition-colors active:scale-95"
                  >
                    Log Out
                  </button>



                  <div className="h-8 w-8 rounded-full overflow-hidden border border-default">

                    <img
                      referrerPolicy="no-referrer"
                      alt="Profile"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqihdDN7BY2ApoMP5NhuvsW7dvZR6_9zZ1fYlmxYz8bqBgrj8oATOFumrsBgNnCnjdi7HsCLOJj5asC5Zwh661AnozRqWMxR8pye6v-bFjV4Uu-Wp8bRos2SKp3KICX0Hvu9TiCtGLqbyXWyM01SynbXQom1XJ0odHOc3fRQ6jVqCsFDllIwE9ggxNW59vegCgkBrdnrjVdT8wqmFOjsF7RjozYOZr9RKiHXW-MJMI15KFCMuvcuVimtUoZVCyNrKqieVAPE0tvpND"
                      className="w-full h-full object-cover"
                    />

                  </div>


                </div>


              ) : (


                <>

                  <Link
                    href="/login"
                    className="font-button text-button px-4 py-2 text-on-surface hover:text-primary transition-colors active:scale-95"
                  >
                    Sign In
                  </Link>



                 
                 <Link href="/signup" className="font-button text-button px-5 py-2 bg-primary text-on-primary border-2 border-default active:scale-95 transition-transform text-center inline-block"
                 >
                  Sign Up
                  </Link>


                </>


              )}


            </div>


          </div>


        </div>


      </nav>




      <main className="flex-grow">
        {children}
      </main>





      <footer className="w-full mt-16 bg-surface border-t border-default">

        <div className="flex flex-col md:flex-row justify-between items-center px-gutter py-12 max-w-container-max mx-auto">


          <div className="mb-8 md:mb-0">

            <span className="font-headline-md text-headline-md font-black text-on-surface">
              ravepass
            </span>

            <p className="font-body-md text-body-md text-text-muted mt-2">
              © 2026 ravepass. All rights reserved.
            </p>

          </div>




          <div className="flex flex-wrap justify-center gap-8">


            <Link className="font-body-md text-body-md text-text-muted hover:text-primary transition-colors underline-offset-4 hover:underline" href="/how-it-works">
              How It Works
            </Link>


            <Link className="font-body-md text-body-md text-text-muted hover:text-primary transition-colors underline-offset-4 hover:underline" href="/pricing">
              Pricing
            </Link>


            <Link className="font-body-md text-body-md text-text-muted hover:text-primary transition-colors underline-offset-4 hover:underline" href="/about">
              About
            </Link>


            <Link className="font-body-md text-body-md text-text-muted hover:text-primary transition-colors underline-offset-4 hover:underline" href="/blog">
              Blog
            </Link>


            <a className="font-body-md text-body-md text-text-muted hover:text-primary transition-colors underline-offset-4 hover:underline" href="#">
              Privacy
            </a>


          </div>


        </div>

      </footer>


    </div>
  );
}