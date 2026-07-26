import { create } from 'zustand'

interface CrisisModalState {
  isOpen: boolean
  open: () => void
  close: () => void
}

const useCrisisModal = create<CrisisModalState>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}))

export default useCrisisModal
