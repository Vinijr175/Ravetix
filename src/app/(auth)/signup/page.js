"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function SignupPage() {
  const router = useRouter();
  const { loginUser } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [isOrganizer, setIsOrganizer] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !terms) return;
    
    const role = isOrganizer ? 'organizer' : 'attendee';
    loginUser(email, role, name);
    
    if (role === 'organizer') {
      router.push('/dashboard');
    } else {
      router.push('/discover');
    }
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col justify-between selection:bg-primary selection:text-white antialiased">
      <main className="flex-grow flex items-center justify-center p-margin-mobile md:p-margin-desktop w-full max-w-container-max mx-auto my-12">
        <div className="w-full max-w-[1000px] flex flex-col lg:flex-row border border-border-default bg-surface-container-lowest overflow-hidden">
          {/* Visual Side (Split Screen Pattern) */}
          <div className="hidden lg:block lg:w-1/2 relative bg-surface-container-highest border-r border-border-default">
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ 
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBf4vINXaj90pPZHfoKuy3Ax3lFePt2qDCFDMVEa5sWx1yJFrkZOJs8ZE6XdRSWRDt9VmOWUv0BEopyvUsY_q4tlt1rxSw26oAWsB-Pn6AAZv6h6GXrJYkdX7n3DjBM9tALvGx2yX-OSlF_OuyEXy3UWJj5fLRD5x6iRGALtaFQjGtTUYX_Bu-YkrDPrMdz4IildCzqchRdX1AHESvJnjgHB66JHXcSCgtIGyeL_VPANW-IZDMR7Kp9wY67W8VIzCB7FkAyhawz5Gk8')",
                filter: "grayscale(100%) contrast(120%)" 
              }}
            ></div>
            <div className="absolute inset-0 bg-black/30 mix-blend-multiply"></div>
            <div className="absolute bottom-[40px] left-[40px]">
              <h1 className="font-headline-xl text-headline-xl text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                FEEL<br />THE<br />BASS
              </h1>
            </div>
          </div>

          {/* Form Side */}
          <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
            <div className="mb-10">
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">Join the Rave</h2>
              <p className="font-body-md text-body-md text-text-muted">Create your account to access exclusive tickets and events.</p>
            </div>
            <div className="flex flex-col gap-4 mb-8">
              <button 
                onClick={() => { loginUser("google_signup@ravepass.com"); router.push('/dashboard'); }}
                className="outline-button font-button text-button w-full py-4 flex items-center justify-center gap-3 transition-colors duration-200 border-2 border-default bg-white hover:bg-surface-container-low" 
                type="button"
              >
                <img referrerPolicy="no-referrer" alt="Google Logo" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida/AP1WRLvqapfF1a4-4kpB0MB0DGdby3wNV9eAz0vw6CCKojq5H6YU1NDrIvryfNhO-noPZ-bZmalm2HS5oWbgoBKgv_Zw7FHW6fJZxP3CtUuJR2QGO7m8S0q8lflc5L3_gw4QCNLlbj_P_DjtZKG6erd5X51NnQz7ocqgjX-hXv_cPgoVhG_k1TCJBo7o3i11D4py-tpHM4_N5W54yrrGESEtPqp4oNV-k0xckqlkAlACPAIf9dvZHQ00uYoq7X0"/>
                Continue with Google
              </button>
              <button 
                onClick={() => { loginUser("apple_signup@ravepass.com"); router.push('/dashboard'); }}
                className="outline-button font-button text-button w-full py-4 flex items-center justify-center gap-3 transition-colors duration-200 border-2 border-default bg-white hover:bg-surface-container-low" 
                type="button"
              >
                <img referrerPolicy="no-referrer" alt="Apple Logo" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida/AP1WRLsH9uPW2ty0C_KooI9Z7pU0VXCsI091-5Ab27dEQ3bRT6X9YIXrPi8Py3ZVCzi6GYuaSQu0TTIDlGiFOLngg4k0hErX794moOo_XN3eVwceckwiZTfH6yqyXapbB04OhyIDaZyI9L91mY6YDIIDgJRBeTIClbFZHtBfObhuDKyNq4dTmgEDsMZRcayalkp52PhxmTzg_L3HFDrIl0dqGwg62huO4ZsePoAjoS3EkkLopRJxUMh-OIuHo4hK"/>
                Continue with Apple
              </button>
            </div>
            <div className="flex items-center mb-8">
              <div className="flex-grow h-px bg-surface-variant"></div>
              <span className="px-4 font-label-caps text-label-caps text-text-muted">OR REGISTER WITH EMAIL</span>
              <div className="flex-grow h-px bg-surface-variant"></div>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label className="block font-button text-button text-on-surface mb-2" htmlFor="fullName">FULL NAME</label>
                <input 
                  className="input-field w-full px-4 py-3 bg-surface-container-lowest font-body-md text-body-md text-on-surface placeholder:text-text-muted border border-default outline-none" 
                  id="fullName" 
                  name="fullName" 
                  placeholder="Jane Doe" 
                  required 
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="block font-button text-button text-on-surface mb-2" htmlFor="email">EMAIL ADDRESS</label>
                <input 
                  className="input-field w-full px-4 py-3 bg-surface-container-lowest font-body-md text-body-md text-on-surface placeholder:text-text-muted border border-default outline-none" 
                  id="email" 
                  name="email" 
                  placeholder="jane@example.com" 
                  required 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="block font-button text-button text-on-surface mb-2" htmlFor="password">PASSWORD</label>
                <input 
                  className="input-field w-full px-4 py-3 bg-surface-container-lowest font-body-md text-body-md text-on-surface placeholder:text-text-muted border border-default outline-none" 
                  id="password" 
                  name="password" 
                  placeholder="••••••••" 
                  required 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="flex items-start gap-3 mt-2">
                <label className="flex items-center gap-3 cursor-pointer select-none w-full">
                  <input 
                    type="checkbox"
                    checked={isOrganizer}
                    onChange={(e) => setIsOrganizer(e.target.checked)}
                    className="hidden"
                  />
                  <div className={`w-5 h-5 border-2 border-default flex-shrink-0 flex items-center justify-center transition-colors ${
                    isOrganizer ? 'bg-primary border-primary' : 'bg-white'
                  }`}>
                    {isOrganizer && (
                      <span className="material-symbols-outlined text-xs font-bold text-white">check</span>
                    )}
                  </div>
                  <div>
                    <span className="font-button text-sm text-on-surface font-bold">I am an Event Organizer</span>
                    <p className="font-body-sm text-xs text-text-muted mt-0.5">Gives access to create and manage events from the Organizer Dashboard.</p>
                  </div>
                </label>
              </div>
              <div className="flex items-start gap-3 mt-2">
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input 
                    type="checkbox"
                    checked={terms}
                    onChange={(e) => setTerms(e.target.checked)}
                    required
                    className="hidden"
                  />
                  <div className={`w-5 h-5 border-2 border-default flex items-center justify-center transition-colors ${
                    terms ? 'bg-primary border-primary' : 'bg-white'
                  }`}>
                    {terms && (
                      <span className="material-symbols-outlined text-xs font-bold text-white">check</span>
                    )}
                  </div>
                  <span className="font-body-md text-body-md text-text-muted text-sm leading-tight cursor-pointer">
                    By creating an account, you agree to our <a className="text-on-surface underline hover:text-primary transition-colors" href="#">Terms of Service</a> and <a className="text-on-surface underline hover:text-primary transition-colors" href="#">Privacy Policy</a>.
                  </span>
                </label>
              </div>
              <button className="solid-button font-button text-button w-full py-4 mt-4 transition-colors duration-200 bg-primary text-white hover:bg-primary/90" type="submit">
                CREATE ACCOUNT
              </button>
            </form>
            <p className="mt-8 text-center font-body-md text-body-md text-text-muted text-sm">
              Already have an account? <Link className="text-on-surface font-semibold underline hover:text-primary transition-colors ml-1" href="/login">Log in</Link>
            </p>
          </div>
        </div>
      </main>

      <footer className="w-full border-t-2 border-default dark:border-outline-variant bg-surface dark:bg-on-surface">
        <div className="max-w-container-max mx-auto px-margin-desktop py-16 flex flex-col md:flex-row justify-between items-start gap-gutter">
          <div className="text-headline-md font-headline-md font-black text-on-surface dark:text-surface">
            RAVEPASS
          </div>
          <div className="font-label-caps text-label-caps uppercase tracking-widest text-text-muted dark:text-surface-variant">
            © 2026 RAVEPASS. ALL RIGHTS RESERVED.
          </div>
          <div className="flex flex-col md:flex-row gap-4 font-label-caps text-label-caps uppercase tracking-widest">
            <a className="text-text-muted dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary" href="#">Terms of Service</a>
            <a className="text-text-muted dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary" href="#">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
