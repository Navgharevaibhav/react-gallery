// src/hooks/useReactions.js
import { useEffect, useState } from 'react'
import { db } from '../Services/db'
import { useUserStore } from '../store/userStore'

export function useReactions(imageId) {
  const { userId } = useUserStore()
  const [reactions, setReactions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!imageId) return

    // Subscribe to reactions for this image
    const unsubscribe = db
      .collection('reactions')
      .where('imageId', '==', imageId)
      .onSnapshot((snapshot) => {
        const items = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        setReactions(items)
        setLoading(false)
      })

    return () => unsubscribe()
  }, [imageId])

  const addReaction = async (emoji) => {
    if (!imageId) return
    await db.collection('reactions').add({
      imageId,
      emoji,
      userId,
      createdAt: Date.now(),
    })
  }

  return { reactions, loading, addReaction }
}
