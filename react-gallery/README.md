# FotoOwl React Intern – Real-Time Gallery

A responsive React gallery application built for the **FotoOwl React Intern – Real-Time Gallery Interaction Task (Round 1)**. It displays photos from Unsplash, lets users open a focused image view, react with emojis, add comments, and see a live activity feed (currently local, designed to be backed by InstantDB).

---

## ✨ Features

- **Unsplash gallery grid**
  - Fetches photos from the Unsplash API.
  - Responsive layout (2–4 columns) with Tailwind CSS.
  - Hover effects on images.

- **Focused image modal**
  - Click any image to open a large view.
  - Shows photographer info, avatar, likes, resolution, and Unsplash link.
  - Closes on background click or "X" button.

- **Emoji reactions (UI complete)**
  - Emoji buttons (❤️ 🔥 👍 😂 😍) on each focused image.
  - Currently log interactions locally and push them into the feed.
  - Designed to be persisted and synced in real time via InstantDB.

- **Comments (per image, local)**
  - Text input + "Post" button in the focused image sidebar.
  - Comments listed in a scrollable area.
  - Currently stored locally per session, designed to be moved to InstantDB.

- **Activity feed (right sidebar)**
  - Shows a live list of reactions and comments made in the current session.
  - Displays messages like:
    - `Reacted ❤️ to Image ...`
    - `Commented "Nice shot" on Image ...`
  - UI matches the "Feed Section" requirement and is wired to be backed by InstantDB.

- **Modern React patterns**
  - Functional components only.
  - Hooks (state, effects).
  - React Query for API data fetching and caching.
  - Zustand for global state (selected image, user identity, feed events).

---

## 🧰 Tech Stack

- **React** (functional components)
- **Vite** (fast dev server and bundler)
- **Tailwind CSS** (utility-first styling)
- **@tanstack/react-query** (Unsplash API data fetching/caching)
- **Zustand** (lightweight global state management)
- **Axios** (HTTP client)
- **Lucide React** (icons)
- **Unsplash API** (image data source)
- **InstantDB** (planned/partially wired real-time backend for reactions, comments, feed)

---

## 🚀 Getting Started

### 1. Prerequisites

- Node.js 18+
- npm (comes with Node)

### 2. Clone and install

```bash
git clone https://github.com/Navgharevaibhav/react-gallery.git
cd react-gallery
npm install
