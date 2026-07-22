/**
 * OrderService
 * Handles ticket checkout, inventory reservation, and order history.
 */

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const orderService = {
  
  // Reserve ticket inventory for 10 minutes during checkout
  async reserveTickets(eventId, ticketSelections) {
    await delay(500);
    // Mock response
    return {
      reservationId: `res_${Date.now()}`,
      expiresAt: new Date(Date.now() + 10 * 60000).toISOString(), // 10 mins from now
      reservedTickets: ticketSelections,
      status: 'pending'
    };
  },

  // Confirm an order after payment success
  async confirmOrder(reservationId, attendeeInfo, paymentIntent) {
    await delay(800);
    // Mock confirmation
    return {
      orderId: `ord_${Date.now()}`,
      status: 'completed',
      totalAmount: 45000, // mock value
      createdAt: new Date().toISOString()
    };
  },

  // Get orders for the logged-in attendee
  async getMyOrders(userId) {
    await delay(300);
    // Mock attendee order history
    return [];
  },

  // Get orders placed for a specific event (Organizer view)
  async getEventOrders(eventId) {
    await delay(400);
    return [];
  }
};
