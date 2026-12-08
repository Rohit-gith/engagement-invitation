import { create } from 'zustand'

export const useInviteStore = create((set) => ({
  // Envelope khula hai ya nahi (har visit par envelope fir se dikhega)
  opened: false,
  openInvite: () => set({ opened: true }),

  // Background music chal raha hai ya nahi
  musicOn: false,
}))
