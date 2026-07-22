/**
 * AnalyticsService
 * Aggregates statistics for organizer dashboards.
 */

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const analyticsService = {
  
  // Get high-level summary stats for the dashboard overview
  async getDashboardSummary(organizerId) {
    await delay(400);
    // Mock stats
    return {
      totalRevenue: 2450000,
      ticketsSold: 1254,
      activeEvents: 3,
      conversionRate: 12.5 // percentage
    };
  },

  // Get time-series sales data for charts
  async getSalesData(eventId, timeRange = '7d') {
    await delay(300);
    // Mock chart data
    return [
      { date: 'Mon', sales: 120000 },
      { date: 'Tue', sales: 150000 },
      { date: 'Wed', sales: 90000 },
      { date: 'Thu', sales: 300000 },
      { date: 'Fri', sales: 450000 }
    ];
  }
};
