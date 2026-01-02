// src/services/unsplash.js
import axios from 'axios'  // Library for HTTP requests

const API_KEY = 'eBxYHKn3L_9vG1MSG23LioyogIDOL7YAJYvvJz1twMo'  // Your Unsplash Access Key
const BASE_URL = 'https://api.unsplash.com'  // Unsplash endpoint

export const unsplashApi = {
  getPhotos: async (page = 1, perPage = 20) => {
    const response = await axios.get(`${BASE_URL}/photos`, {
      params: { page, per_page: perPage },  // Page number and count
      headers: { Authorization: `Client-ID ${API_KEY}` }  // Auth header
    })
    return response.data  // Array of photo objects
  },
}
