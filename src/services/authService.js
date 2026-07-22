/**
 * AuthService
 * Handles user authentication, session validation, and roles.
 */

// Simulating a delay for API requests
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  
  async login(email, password) {
    await delay(500);
    // Mock login logic
    if (email && password) {
      // Return mock user and token
      return {
        user: {
          id: "u_12345",
          email,
          name: email.split('@')[0],
          role: "attendee", // default role, will be overridden by real DB
        },
        token: "mock_jwt_token_123"
      };
    }
    throw new Error("Invalid credentials");
  },

  async signup(email, password, isOrganizer = false) {
    await delay(600);
    return {
      user: {
        id: "u_99999",
        email,
        name: email.split('@')[0],
        role: isOrganizer ? "organizer" : "attendee",
      },
      token: "mock_jwt_token_456"
    };
  },

  async logout() {
    await delay(200);
    return true;
  },

  // Gets current user from local session / token validation
  async getCurrentUser() {
    await delay(200);
    const savedUser = localStorage.getItem('ravepass_user');
    if (savedUser) {
      return JSON.parse(savedUser);
    }
    return null;
  }
};
