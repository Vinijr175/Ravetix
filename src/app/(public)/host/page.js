"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { uploadService } from '@/services/uploadService';

const STEPS = ['Basic Info', 'Date & Venue', 'Tickets', 'Media', 'Preview'];

const defaultTier = () => ({ name: '', price: '', description: '', qty: '', unlimited: true });

export default function HostPage() {
  const router = useRouter();
  const { user, addNewEvent } = useApp();
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '', category: 'Music', description: '',
    date: '', time: '', location: '',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5-R8zFKMoRz4oGPELWqxfGlvj2d5pNyFGLkjZCWa6IWs1ErqSSpAjYL0PqLD0h8WWYPUKZbwxEuMiCg0fuSH8tX9gAmVNBXkJE5mFr6ggGawKEbLUKFiJZIaB0kZZHO8c0_6hK8fh1iNfxsjZJDMjZiGXa_mAZLarTxqUykjYB-bR3StQ4d0qzSBhksTzzhNVDe_32jSJiU8T2YVUSrBkUzFTbxvkiyOzyIJrJBicgPS2HwoH314eU3r3y_3NBZ_OA_HwaVSRQmBH',
    floorPlan: null,
  });
  const [tickets, setTickets] = useState([{ name: 'General Admission', price: '', description: 'Standard entry', qty: '', unlimited: true }]);
  const [imagePreview, setImagePreview] = useState(null);

  // Route guard
  useEffect(() => {
    if (!user.isLoggedIn) { router.replace('/login'); return; }
    if (user.role !== 'organizer') { router.replace('/'); }
  }, [user, router]);

  if (!user.isLoggedIn || user.role !== 'organizer') return null;

  const handle = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const updateTicket = (idx, field, value) => {
    setTickets(prev => prev.map((t, i) => i === idx ? { ...t, [field]: value } : t));
  };
  const addTier = () => setTickets(prev => [...prev, defaultTier()]);
  const removeTier = (idx) => setTickets(prev => prev.filter((_, i) => i !== idx));

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const result = await uploadService.uploadImage(file, 'banners');
      setFormData(prev => ({ ...prev, image: result.url }));
      setImagePreview(result.url);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async () => {
    if (user.role !== 'organizer') return;
    setIsSubmitting(true);
    try {
      const newEvent = {
        ...formData,
        tickets,
        ticketTiers: tickets.map(t => ({
          name: t.name,
          price: Number(t.price) || 0,
          description: t.description,
          qty: t.unlimited ? 0 : Number(t.qty),
          unlimited: t.unlimited,
        })),
        price: Number(tickets[0]?.price) || 0,
        priceLabel: Number(tickets[0]?.price) > 0 ? `₦${Number(tickets[0].price).toLocaleString()}` : 'FREE ENTRY',
        capacity: tickets.reduce((acc, t) => acc + (t.unlimited ? 9999 : Number(t.qty) || 0), 0) || 500,
        organizerId: user.email,
        status: 'draft',
      };
      addNewEvent(newEvent);
      setIsSubmitting(false);
      router.push('/dashboard/events');
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
    }
  };

  const inputClass = "w-full px-4 py-3 border-2 border-black bg-white font-body-md outline-none focus:bg-surface-subtle transition-colors";
  const labelClass = "block font-label-caps text-xs uppercase tracking-widest mb-2";

  return (
    <main className="min-h-screen py-16 px-gutter">
      {/* Header */}
      <div className="max-w-3xl mx-auto mb-10">
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => router.back()} className="font-body-sm text-sm text-text-muted hover:text-primary underline">← Back</button>
        </div>
        <h1 className="font-headline-xl text-4xl uppercase">Create a New Event</h1>
        <p className="font-body-md text-text-muted mt-2">Fill in your event details and add ticket tiers to publish.</p>
      </div>

      {/* Progress Steps */}
      <div className="max-w-3xl mx-auto mb-10 flex items-center">
        {STEPS.map((label, i) => (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => i < step && setStep(i)}>
              <div className={`w-8 h-8 border-2 border-black flex items-center justify-center font-bold text-sm ${i <= step ? 'bg-primary text-white' : 'bg-white text-black'}`}>
                {i < step ? '✓' : i + 1}
              </div>
              <span className="font-label-caps text-xs uppercase hidden sm:block">{label}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-1 ${i < step ? 'bg-primary' : 'bg-black/20'}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Step 0: Basic Info */}
        {step === 0 && (
          <div className="brutalist-card border-2 border-black p-8 brutalist-shadow bg-white animate-fade-in space-y-6">
            <h2 className="font-headline-lg text-2xl uppercase border-b-2 border-black pb-3">Basic Information</h2>
            <div>
              <label className={labelClass}>Event Title *</label>
              <input name="title" value={formData.title} onChange={handle} required className={inputClass} placeholder="e.g. Electric Shore Sunset Party" />
            </div>
            <div>
              <label className={labelClass}>Category</label>
              <select name="category" value={formData.category} onChange={handle} className={inputClass}>
                {['Music', 'Nightlife', 'Workshops', 'Art', 'Sports', 'Comedy', 'Food & Drink'].map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Description</label>
              <textarea name="description" value={formData.description} onChange={handle} rows={4} className={inputClass} placeholder="Tell attendees what to expect..." />
            </div>
            <div className="flex justify-end">
              <button onClick={() => { if (formData.title) setStep(1); }} className="py-3 px-10 bg-primary text-white border-2 border-black font-button uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all">
                Next: Date & Venue →
              </button>
            </div>
          </div>
        )}

        {/* Step 1: Date & Venue */}
        {step === 1 && (
          <div className="brutalist-card border-2 border-black p-8 brutalist-shadow bg-white animate-fade-in space-y-6">
            <h2 className="font-headline-lg text-2xl uppercase border-b-2 border-black pb-3">Date & Venue</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Date *</label>
                <input name="date" value={formData.date} onChange={handle} type="date" required className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Start Time</label>
                <input name="time" value={formData.time} onChange={handle} type="time" className={inputClass} />
              </div>
            </div>
            <div>
              <label className={labelClass}>Venue / Location *</label>
              <input name="location" value={formData.location} onChange={handle} required className={inputClass} placeholder="e.g. Hard Rock Beach, Lagos" />
            </div>
            <div className="flex gap-4 justify-between">
              <button onClick={() => setStep(0)} className="py-3 px-10 border-2 border-black font-button uppercase tracking-widest hover:bg-surface-subtle transition-colors">← Back</button>
              <button onClick={() => { if (formData.date && formData.location) setStep(2); }} className="py-3 px-10 bg-primary text-white border-2 border-black font-button uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all">
                Next: Tickets →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Tickets */}
        {step === 2 && (
          <div className="brutalist-card border-2 border-black p-8 brutalist-shadow bg-white animate-fade-in space-y-6">
            <h2 className="font-headline-lg text-2xl uppercase border-b-2 border-black pb-3">Ticket Tiers</h2>
            <div className="space-y-4">
              {tickets.map((tier, idx) => (
                <div key={idx} className="border-2 border-black p-5 bg-surface-subtle space-y-3">
                  <div className="flex justify-between items-center">
                    <p className="font-label-caps text-xs uppercase font-bold">Tier {idx + 1}</p>
                    {tickets.length > 1 && (
                      <button onClick={() => removeTier(idx)} className="text-xs font-button text-red-600 hover:underline uppercase">Remove</button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Ticket Name *</label>
                      <input value={tier.name} onChange={e => updateTicket(idx, 'name', e.target.value)} className={inputClass} placeholder="e.g. VIP Pass" />
                    </div>
                    <div>
                      <label className={labelClass}>Price (₦) — 0 = Free</label>
                      <input type="number" value={tier.price} onChange={e => updateTicket(idx, 'price', e.target.value)} className={inputClass} placeholder="0" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Description</label>
                      <input value={tier.description} onChange={e => updateTicket(idx, 'description', e.target.value)} className={inputClass} placeholder="What's included?" />
                    </div>
                    <div>
                      <label className={labelClass}>Quantity</label>
                      <div className="flex gap-2 items-center">
                        <input type="number" disabled={tier.unlimited} value={tier.qty} onChange={e => updateTicket(idx, 'qty', e.target.value)} className={`${inputClass} flex-1 disabled:opacity-40`} placeholder="100" />
                        <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap">
                          <input type="checkbox" checked={tier.unlimited} onChange={e => updateTicket(idx, 'unlimited', e.target.checked)} className="w-4 h-4 accent-primary" />
                          <span className="font-body-sm text-xs">Unlimited</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={addTier} className="w-full py-3 border-2 border-dashed border-black font-button uppercase tracking-widest text-sm hover:bg-surface-subtle transition-colors">
                + Add Another Ticket Tier
              </button>
            </div>
            <div className="flex gap-4 justify-between">
              <button onClick={() => setStep(1)} className="py-3 px-10 border-2 border-black font-button uppercase tracking-widest hover:bg-surface-subtle transition-colors">← Back</button>
              <button onClick={() => { if (tickets.every(t => t.name)) setStep(3); }} className="py-3 px-10 bg-primary text-white border-2 border-black font-button uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all">
                Next: Media →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Media */}
        {step === 3 && (
          <div className="brutalist-card border-2 border-black p-8 brutalist-shadow bg-white animate-fade-in space-y-6">
            <h2 className="font-headline-lg text-2xl uppercase border-b-2 border-black pb-3">Event Media</h2>
            <div>
              <label className={labelClass}>Event Banner Image</label>
              <div className="border-2 border-dashed border-black p-8 text-center cursor-pointer hover:bg-surface-subtle transition-colors">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full max-h-48 object-cover mb-4" />
                ) : (
                  <span className="material-symbols-outlined text-5xl text-text-muted opacity-50 mb-3 block">add_photo_alternate</span>
                )}
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="banner-upload" />
                <label htmlFor="banner-upload" className="font-button text-sm uppercase cursor-pointer hover:text-primary transition-colors underline">
                  {imagePreview ? 'Change Image' : 'Upload Banner Image'}
                </label>
              </div>
              <p className="font-body-sm text-xs text-text-muted mt-2">Or paste an image URL below:</p>
              <input name="image" value={formData.image} onChange={handle} className={`${inputClass} mt-2`} placeholder="https://..." />
            </div>
            <div className="flex gap-4 justify-between">
              <button onClick={() => setStep(2)} className="py-3 px-10 border-2 border-black font-button uppercase tracking-widest hover:bg-surface-subtle transition-colors">← Back</button>
              <button onClick={() => setStep(4)} className="py-3 px-10 bg-primary text-white border-2 border-black font-button uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all">
                Preview Event →
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Preview */}
        {step === 4 && (
          <div className="space-y-6 animate-fade-in">
            <div className="brutalist-card border-2 border-black brutalist-shadow overflow-hidden">
              <div className="relative h-56 border-b-2 border-black bg-black">
                <img src={formData.image} alt="Event Banner" className="w-full h-full object-cover opacity-70 grayscale" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <span className="bg-primary text-white font-button text-xs px-3 py-1 border-2 border-black uppercase mb-3 inline-block">{formData.category}</span>
                  <h2 className="font-headline-xl text-3xl text-white uppercase">{formData.title}</h2>
                </div>
              </div>
              <div className="p-6 bg-white grid grid-cols-3 gap-4 border-b-2 border-black">
                <div><p className="font-label-caps text-xs text-text-muted uppercase">Date</p><p className="font-bold">{formData.date}</p></div>
                <div><p className="font-label-caps text-xs text-text-muted uppercase">Time</p><p className="font-bold">{formData.time || 'TBC'}</p></div>
                <div><p className="font-label-caps text-xs text-text-muted uppercase">Venue</p><p className="font-bold">{formData.location}</p></div>
              </div>
              <div className="p-6 bg-white border-b-2 border-black">
                <p className="font-label-caps text-xs text-text-muted uppercase mb-2">About</p>
                <p className="font-body-md text-on-surface/80">{formData.description || 'No description provided.'}</p>
              </div>
              <div className="p-6 bg-white space-y-2">
                <p className="font-label-caps text-xs text-text-muted uppercase mb-3">Ticket Tiers</p>
                {tickets.map((t, i) => (
                  <div key={i} className="flex justify-between items-center border-2 border-black p-3">
                    <span className="font-body-md font-bold">{t.name || `Tier ${i + 1}`}</span>
                    <span className="font-headline-md font-black">{Number(t.price) === 0 ? 'FREE' : `₦${Number(t.price).toLocaleString()}`}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-4 justify-between">
              <button onClick={() => setStep(3)} className="py-3 px-10 border-2 border-black font-button uppercase tracking-widest hover:bg-surface-subtle transition-colors">← Edit</button>
              <button onClick={handleSubmit} disabled={isSubmitting} className="py-3 px-10 bg-primary text-white border-2 border-black font-button uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all disabled:opacity-60">
                {isSubmitting ? 'Saving Draft...' : '🚀 Publish Event Draft'}
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
