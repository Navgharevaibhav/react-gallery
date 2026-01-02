// src/components/ImageModal.jsx
import { useFeedStore } from '../Store/feedStore'
import { useState } from 'react'
import { useGalleryStore } from '../Store/galleryStore'
import { X, Heart } from 'lucide-react'

function ImageModal() {
  const { selectedImage, closeImage } = useGalleryStore();
  const { addEvent } = useFeedStore()

  const [commentText, setCommentText] = useState('')
  const [comments, setComments] = useState([])

  // If no image is selected, do not render the modal
  if (!selectedImage) return null

  // Placeholder reactions (no backend yet)
  const emojiOptions = ['❤️', '🔥', '👍', '😂', '😍']
  const reactions = []
  const loading = false

  const addReaction = (emoji) => {
  console.log('Clicked emoji:', emoji, 'for image:', selectedImage.id)

  addEvent({
    type: 'reaction',
    emoji,
    imageId: selectedImage.id,
    imageDescription: selectedImage.description || 'Image',
  })
}


 const handleAddComment = (e) => {
  e.preventDefault()
  if (!commentText.trim()) return

  const text = commentText.trim()

  const newComment = {
    id: Date.now(),
    text,
  }
  setComments((prev) => [...prev, newComment])
  setCommentText('')

  addEvent({
    type: 'comment',
    text,
    imageId: selectedImage.id,
    imageDescription: selectedImage.description || 'Image',
  })
}


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      {/* Background overlay; clicking closes modal */}
      <div
        className="absolute inset-0"
        onClick={closeImage}
      />

      {/* Modal content */}
      <div className="relative z-10 max-w-5xl w-full mx-4 bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700 bg-slate-800">
          <div>
            <h2 className="text-white font-semibold">
              {selectedImage.description || 'Image from Unsplash'}
            </h2>
            <p className="text-sm text-slate-400">
              by {selectedImage.user?.name || 'Unknown'}
            </p>
          </div>
          <button
            onClick={closeImage}
            className="p-2 rounded-full hover:bg-slate-700 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="grid md:grid-cols-3 gap-4 p-4">
          {/* Big image */}
          <div className="md:col-span-2">
            <img
              src={selectedImage.urls?.regular}
              alt={selectedImage.description || 'Unsplash image'}
              className="w-full max-h-[70vh] object-cover rounded-xl"
            />
          </div>

          {/* Sidebar: user + likes + reactions + comments */}
          <div className="space-y-4 text-slate-200">
            {/* User info */}
            <div className="flex items-center gap-2">
              {selectedImage.user?.profile_image?.small && (
                <img
                  src={selectedImage.user.profile_image.small}
                  alt={selectedImage.user?.name}
                  className="w-10 h-10 rounded-full"
                />
              )}
              <div>
                <p className="font-medium">
                  {selectedImage.user?.name || 'Unknown'}
                </p>
                <p className="text-xs text-slate-400">
                  @{selectedImage.user?.username}
                </p>
              </div>
            </div>

            {/* Likes */}
            <div className="flex items-center gap-2 text-sm">
              <Heart className="w-4 h-4 text-red-400" />
              <span>{selectedImage.likes} likes</span>
            </div>

            {/* Image details */}
            <div className="text-sm text-slate-300">
              <p>
                Resolution: {selectedImage.width} × {selectedImage.height}
              </p>
              <p>
                Download:
                <a
                  href={selectedImage.links?.html}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 underline ml-1"
                >
                  view on Unsplash
                </a>
              </p>
            </div>

            {/* Emoji reactions UI (placeholder) */}
            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-2">
                Reactions
              </h3>
              <div className="flex flex-wrap gap-2 mb-3">
                {emojiOptions.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => addReaction(emoji)}
                    className="px-3 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-lg"
                  >
                    {emoji}
                  </button>
                ))}
              </div>

              {loading ? (
                <p className="text-xs text-slate-500">
                  Loading reactions...
                </p>
              ) : reactions.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No reactions yet. Be the first!
                </p>
              ) : (
                <div className="flex flex-wrap gap-2 text-sm">
                  {Object.entries(
                    reactions.reduce((acc, r) => {
                      acc[r.emoji] = (acc[r.emoji] || 0) + 1
                      return acc
                    }, {})
                  ).map(([emoji, count]) => (
                    <span
                      key={emoji}
                      className="px-3 py-1 rounded-full bg-slate-800 text-slate-100"
                    >
                      {emoji} × {count}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Comments section */}
            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-2">
                Comments
              </h3>

              {/* Comment list */}
              <div className="space-y-2 max-h-40 overflow-y-auto mb-3">
                {comments.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    No comments yet. Be the first to comment!
                  </p>
                ) : (
                  comments.map((c) => (
                    <div
                      key={c.id}
                      className="bg-slate-800/80 px-3 py-2 rounded-lg text-sm"
                    >
                      {c.text}
                    </div>
                  ))
                )}
              </div>

              {/* Comment input */}
              <form onSubmit={handleAddComment} className="flex gap-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-purple-600 hover:bg-purple-500 text-sm font-medium rounded-lg"
                >
                  Post
                </button>
              </form>
            </div>

            <p className="text-xs text-slate-500">
              This sidebar will be connected to real-time backend later.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ImageModal
