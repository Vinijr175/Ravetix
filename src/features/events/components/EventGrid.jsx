import React from 'react';
import { EventCard } from './EventCard';

export function EventGrid({ events, emptyMessage = "No events found." }) {
  if (!events || events.length === 0) {
    return (
      <div className="py-20 text-center brutalist-card bg-surface-subtle border-dashed border-2 border-text-muted">
        <span className="material-symbols-outlined text-5xl text-text-muted mb-4 opacity-50">event_busy</span>
        <p className="font-body-lg text-text-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {events.map(event => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
