import { create } from 'zustand'

const useStore = create((set) => ({
  // Mobile menu state
  isMenuOpen: false,
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  closeMenu: () => set({ isMenuOpen: false }),

  // Modal state
  isModalOpen: false,
  modalContent: null,
  openModal: (content) => set({ isModalOpen: true, modalContent: content }),
  closeModal: () => set({ isModalOpen: false, modalContent: null }),

  // Contact form state
  formStatus: 'idle', // 'idle' | 'loading' | 'success' | 'error'
  formMessage: '',
  setFormStatus: (status, message = '') =>
    set({ formStatus: status, formMessage: message }),
}))

export default useStore

