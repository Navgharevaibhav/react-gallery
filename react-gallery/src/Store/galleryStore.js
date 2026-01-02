// src/store/galleryStore.js
import { create } from 'zustand'

// Global store for gallery state
export const useGalleryStore = create((set) => ({
  // currently selected image (null = none)
  selectedImage: null,

  // function to open an image
  openImage: (image) => set({ selectedImage: image }),

  // function to close the modal
  closeImage: () => set({ selectedImage: null }),
}))
