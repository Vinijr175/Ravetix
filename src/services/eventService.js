/**
 * EventService
 * Handles event creation, fetching, and lifecycle management.
 */

import { initialEvents } from '../data/events';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const eventService = {
  
  // Get all published events for discovery
  async getEvents(page = 1, filters = {}) {
    await delay(300);
    // Temporary mock using initial data + local storage
    const saved = localStorage.getItem('ravepass_events');
    const allEvents = saved ? JSON.parse(saved) : initialEvents;
    
    // In real API, we'd filter by 'status === published' and handle pagination
    return allEvents;
  },

  // Get a single event by ID or slug
  async getEvent(id) {
    await delay(200);
    const saved = localStorage.getItem('ravepass_events');
    const allEvents = saved ? JSON.parse(saved) : initialEvents;
    return allEvents.find(e => e.id === id) || null;
  },

  // Get events managed by a specific organizer
  async getOrganizerEvents(organizerId) {
    await delay(300);
    const saved = localStorage.getItem('ravepass_events');
    const allEvents = saved ? JSON.parse(saved) : initialEvents;
    // For MVP, if organizerId matches we return them, otherwise just mock it returning all for now
    return allEvents;
  },

  // Create or update an event draft
  async saveEvent(eventData) {
    await delay(600);
    
    const saved = localStorage.getItem('ravepass_events');
    const allEvents = saved ? JSON.parse(saved) : initialEvents;
    
    // Check if updating
    if (eventData.id) {
      const updated = allEvents.map(e => e.id === eventData.id ? { ...e, ...eventData } : e);
      localStorage.setItem('ravepass_events', JSON.stringify(updated));
      return eventData;
    }
    
    // Creating new
    const newEvent = {
      ...eventData,
      id: eventData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      status: eventData.status || 'draft',
      ticketsSold: 0,
      revenue: 0,
      createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('ravepass_events', JSON.stringify([newEvent, ...allEvents]));
    return newEvent;
  },

  // Transition event lifecycle (draft -> published)
  async updateEventStatus(eventId, status) {
    await delay(300);
    const event = await this.getEvent(eventId);
    if(event) {
      return this.saveEvent({ ...event, status });
    }
    throw new Error("Event not found");
  }
};
