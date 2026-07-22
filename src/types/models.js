/**
 * @file models.js
 * Frontend Domain Models for Ravetix.
 * These JSDoc definitions serve as the contract for our service layer and UI components,
 * ensuring strict structural consistency across the application.
 */

/**
 * @typedef {Object} User
 * @property {string} id - Unique identifier
 * @property {string} email - User email address
 * @property {string} name - User display name
 * @property {'attendee' | 'organizer' | 'admin'} role - RBAC role
 * @property {string} [createdAt] - ISO timestamp
 */

/**
 * @typedef {Object} Organizer
 * @property {string} id - Organizer unique identifier
 * @property {string} userId - Reference to the underlying User
 * @property {string} companyName - Brand/Company name
 * @property {Object} [payoutDetails] - Bank or payout metadata
 */

/**
 * @typedef {Object} Event
 * @property {string} id - Unique event identifier or slug
 * @property {string} organizerId - Reference to the Organizer
 * @property {string} title - Event title
 * @property {'draft' | 'preview' | 'published' | 'completed' | 'cancelled'} status - Lifecycle state
 * @property {string} date - Event date/time
 * @property {string} [venueId] - Reference to Venue (optional for MVP)
 * @property {string} location - Display location string
 * @property {string} description - Event details
 * @property {string} [image] - Banner image URL
 * @property {string} [category] - Event category
 * @property {number} ticketsSold - Aggregated count
 * @property {number} capacity - Total event capacity
 * @property {number} revenue - Aggregated revenue
 */

/**
 * @typedef {Object} TicketTier
 * @property {string} id - Tier unique identifier
 * @property {string} eventId - Reference to Event
 * @property {string} name - e.g., 'General Admission', 'VIP'
 * @property {number} price - Cost in currency (e.g., Naira)
 * @property {string} [description] - Perks or details
 * @property {number} capacity - Total available tickets for this tier
 * @property {number} [limitPerOrder] - Max tickets a user can buy at once
 */

/**
 * @typedef {Object} Order
 * @property {string} id - Order unique identifier
 * @property {string} attendeeId - Reference to User
 * @property {string} eventId - Reference to Event
 * @property {number} totalAmount - Total paid
 * @property {'pending' | 'completed' | 'failed' | 'refunded'} status - Payment status
 * @property {string} [createdAt] - ISO timestamp
 */

/**
 * @typedef {Object} TicketInstance
 * @property {string} id - Unique QR/Ticket identifier
 * @property {string} orderId - Reference to Order
 * @property {string} ticketTierId - Reference to TicketTier
 * @property {string} [qrCode] - Generated QR hash/URL
 * @property {boolean} checkedIn - Scan status
 */

export {}; // Make this file a module
