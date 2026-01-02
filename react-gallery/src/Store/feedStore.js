import { create } from 'zustand'

export const useFeedStore = create((set) => ({
  events: [],

  addEvent: (event) =>
    set((state) => ({
      events: [
        {
          id: Date.now(),
          createdAt: Date.now(),
          ...event,
        },
        ...state.events,
      ],
    })),
}))
