// src/services/db.js
import { createClient } from '@instantdb/react'

// Replace with your actual appId from InstantDB dashboard
const APP_ID = 'cca37e1c-ff57-424c-b4c8-f3e964dc00a3'

export const db = createClient({ appId: APP_ID })
