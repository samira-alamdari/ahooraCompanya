
import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  token: null,

  login: (user, token) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify(user)); 
    set({ user, isAuthenticated: true, token });
  },

  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    set({ user: null, isAuthenticated: false, token: null });
  },

  initializeAuth: () => {
    const storedToken = localStorage.getItem('authToken');
    const storedUser = localStorage.getItem('user');
    
    if (storedToken && storedUser) {
      try {
        const user = JSON.parse(storedUser);
        set({ 
          isAuthenticated: true, 
          token: storedToken,
          user: user
        });
      } catch (error) {
        console.error("Error parsing user data:", error);
        set({ isAuthenticated: false, token: null, user: null });
      }
    }
  },
}));