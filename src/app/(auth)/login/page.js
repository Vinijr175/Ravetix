"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function LoginPage() {
  const router = useRouter();
  const { loginUser } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    
    loginUser(email);
    router.push('/dashboard');
  };

  return (
    <div className="bg-surface text-on-surface font-body-md h-screen w-full flex antialiased">
      {/* Left Pane: Image & Branding */}
      <div className="hidden md:flex relative w-1/2 h-full bg-black border-r border-default overflow-hidden items-center justify-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-70" 
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAn-8QjW85MQjIzzJhyhc00_2jkruzBb1qNAhM-fARNmEUA8RmziykZeVOMioZXhewhVJpwSVofQu4yJVMkg8dgbSPUBeg0FKVmVYa2E63INWC8tmyCN_934XMtsL3qhjAlJZR2LsHxyvSw5scL7oORo5bw9dU9EfkbHwm62wIXtzCRU-GyfdiNt7nrc88jCsupeohaQInswCOOqSC20LnBuKFzQCK6L5PI9C1vqnTHkyc_BCLG1Vcv2UH28fuE4_UAwmmNSPyqOOnL')",
            filter: "grayscale(100%) contrast(120%)"
          }}
        ></div>
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        {/* Overlay Content */}
        <div className="relative z-10 flex flex-col items-center justify-center p-12 text-center text-white">
          <h1 className="text-headline-xl font-headline-xl uppercase tracking-tighter text-white drop-shadow-md">
            Welcome Back
          </h1>
        </div>
        {/* Brand Logo Anchor */}
        <div className="absolute top-[40px] left-[40px] z-20">
          <span className="text-headline-md font-headline-md font-black tracking-tighter text-white uppercase drop-shadow-md">
            RAVEPASS
          </span>
        </div>
      </div>

      {/* Right Pane: Login Form */}
      <div className="w-full md:w-1/2 h-full flex flex-col relative bg-surface overflow-y-auto">
        {/* Mobile Brand Logo Anchor */}
        <div className="md:hidden w-full flex justify-center py-8 border-b border-default bg-surface z-10 sticky top-0">
          <span className="text-headline-md font-headline-md font-black tracking-tighter text-on-surface uppercase">
            RAVEPASS
          </span>
        </div>
        <div className="flex-grow flex flex-col justify-center px-margin-mobile md:px-margin-desktop lg:px-24 py-12 max-w-2xl mx-auto w-full">
          {/* Header section */}
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-headline-lg font-headline-lg text-on-surface mb-2">Sign In</h2>
            <p className="text-body-md font-body-md text-on-surface-variant">Welcome back! Please enter your details.</p>
          </div>
          {/* Social Login */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button 
              onClick={() => { loginUser("google@ravepass.com"); router.push('/dashboard'); }}
              className="flex-1 flex items-center justify-center gap-3 bg-surface-container-lowest border-2 border-default text-on-surface font-button text-button py-3 px-4 hover:bg-surface-container-low transition-colors duration-200" 
              type="button"
            >
              <img referrerPolicy="no-referrer" alt="Google Logo" className="w-5 h-5 object-contain" src="https://lh3.googleusercontent.com/aida/AP1WRLvqapfF1a4-4kpB0MB0DGdby3wNV9eAz0vw6CCKojq5H6YU1NDrIvryfNhO-noPZ-bZmalm2HS5oWbgoBKgv_Zw7FHW6fJZxP3CtUuJR2QGO7m8S0q8lflc5L3_gw4QCNLlbj_P_DjtZKG6erd5X51NnQz7ocqgjX-hXv_cPgoVhG_k1TCJBo7o3i11D4py-tpHM4_N5W54yrrGESEtPqp4oNV-k0xckqlkAlACPAIf9dvZHQ00uYoq7X0"/>
              <span className="uppercase tracking-wide">Google</span>
            </button>
            <button 
              onClick={() => { loginUser("apple@ravepass.com"); router.push('/dashboard'); }}
              className="flex-1 flex items-center justify-center gap-3 bg-surface-container-lowest border-2 border-default text-on-surface font-button text-button py-3 px-4 hover:bg-surface-container-low transition-colors duration-200" 
              type="button"
            >
              <img referrerPolicy="no-referrer" alt="Apple Logo" className="w-5 h-5 object-contain" src="https://lh3.googleusercontent.com/aida/AP1WRLsH9uPW2ty0C_KooI9Z7pU0VXCsI091-5Ab27dEQ3bRT6X9YIXrPi8Py3ZVCzi6GYuaSQu0TTIDlGiFOLngg4k0hErX794moOo_XN3eVwceckwiZTfH6yqyXapbB04OhyIDaZyI9L91mY6YDIIDgJRBeTIClbFZHtBfObhuDKyNq4dTmgEDsMZRcayalkp52PhxmTzg_L3HFDrIl0dqGwg62huO4ZsePoAjoS3EkkLopRJxUMh-OIuHo4hK"/>
              <span className="uppercase tracking-wide">Apple</span>
            </button>
          </div>
          {/* Divider */}
          <div className="relative flex items-center py-2 mb-8">
            <div className="flex-grow border-t border-default"></div>
            <span className="flex-shrink-0 px-4 text-label-caps font-label-caps text-text-muted bg-surface uppercase">Or login with email</span>
            <div className="flex-grow border-t border-default"></div>
          </div>
          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email Input */}
            <div>
              <label className="block text-label-caps font-label-caps text-on-surface mb-2 uppercase" htmlFor="email">Email Address</label>
              <input 
                className="w-full bg-surface-container-lowest border border-default text-on-surface px-4 py-3 placeholder-text-muted focus:outline-none focus:ring-0 focus:border-default focus:border-2 transition-all" 
                id="email" 
                name="email" 
                placeholder="you@example.com" 
                required 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {/* Password Input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-label-caps font-label-caps text-on-surface uppercase" htmlFor="password">Password</label>
                <a className="text-label-caps font-label-caps text-primary hover:underline uppercase" href="#">Forgot Password?</a>
              </div>
              <input 
                className="w-full bg-surface-container-lowest border border-default text-on-surface px-4 py-3 placeholder-text-muted focus:outline-none focus:ring-0 focus:border-default focus:border-2 transition-all" 
                id="password" 
                name="password" 
                placeholder="••••••••" 
                required 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {/* Action Button */}
            <button className="w-full bg-primary text-white border-2 border-default font-button text-button py-4 uppercase tracking-widest hover:opacity-90 transition-opacity duration-200 mt-4" type="submit">
              Sign In
            </button>
          </form>
          {/* Sign Up Prompt */}
          <div className="mt-8 text-center text-body-md font-body-md text-on-surface-variant">
            <span>Don't have an account?</span>
            <Link className="text-primary font-bold hover:underline ml-1" href="/signup">Sign up</Link>
          </div>
        </div>
        {/* Inline Footer / Copyright */}
        <div className="w-full text-center pb-8 px-margin-mobile text-label-caps font-label-caps text-text-muted uppercase tracking-widest mt-auto">
          © 2026 RAVEPASS. ALL RIGHTS RESERVED.
        </div>
      </div>
    </div>
  );
}
