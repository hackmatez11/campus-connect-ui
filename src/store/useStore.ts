import { create } from "zustand";
import { type Role, type User, mockCurrentUser } from "@/mock/data";

interface AppState {
  currentUser: User;
  isDarkMode: boolean;
  sidebarOpen: boolean;
  setRole: (role: Role) => void;
  toggleDarkMode: () => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  currentUser: mockCurrentUser,
  isDarkMode: false,
  sidebarOpen: true,
  setRole: (role) =>
    set((state) => ({
      currentUser: { ...state.currentUser, role },
    })),
  toggleDarkMode: () =>
    set((state) => {
      const next = !state.isDarkMode;
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return { isDarkMode: next };
    }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
