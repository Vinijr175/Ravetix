import React from 'react';
import Link from 'next/link';

export function EventCard({ event }) {
  const { id, title, date, location, image, priceLabel } = event;
  
  return (
    <Link href={`/discover/${id}`} className="group block">
      <div className="brutalist-card bg-white border-2 border-black brutalist-shadow transition-all duration-300 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] h-full flex flex-col">
        
        {/* Image Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-black bg-surface-subtle">
          {image ? (
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-text-muted opacity-50">event</span>
            </div>
          )}
          {/* Price Badge */}
          <div className="absolute top-4 right-4 bg-primary text-white border-2 border-black font-button text-xs uppercase px-3 py-1 font-bold">
            {priceLabel || 'TICKETS'}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          <p className="font-label-caps text-xs text-text-muted uppercase tracking-widest mb-2">
            {date}
          </p>
          <h3 className="font-headline-md text-xl leading-tight mb-3 group-hover:text-primary transition-colors flex-1">
            {title}
          </h3>
          
          <div className="flex items-center text-text-muted mt-auto">
            <span className="material-symbols-outlined text-sm mr-2">location_on</span>
            <span className="font-body-sm text-sm">{location}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
