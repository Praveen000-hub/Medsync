// Zustand auth store
// Note: Install zustand with: npm install zustand

// import { create } from 'zustand';

// interface AuthState {
//   user: any | null;
//   setUser: (user: any) => void;
//   logout: () => void;
// }

// export const useAuthStore = create<AuthState>((set) => ({
//   user: null,
//   setUser: (user) => set({ user }),
//   logout: () => set({ user: null })
// }));

export const useAuthStore = () => ({
  user: null,
  setUser: () => {},
  logout: () => {}
});
