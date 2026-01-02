// src/store/userStore.js
import { create } from 'zustand'

function randomName() {
  const animals = ['lion', 'tiger', 'eagle', 'panda', 'wolf', 'falcon']
  const num = Math.floor(Math.random() * 1000)
  return `${animals[Math.floor(Math.random() * animals.length)]}-${num}`
}

export const useUserStore = create(() => ({
  userId: crypto.randomUUID(),
  username: randomName(),
}))
