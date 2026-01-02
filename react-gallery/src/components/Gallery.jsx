// src/components/Gallery.jsx
import { useQuery } from '@tanstack/react-query'
import { unsplashApi } from '../Services/unsplash'
import { useGalleryStore } from '../Store/galleryStore'

function Gallery() {
  const { data: photos, isLoading, error } = useQuery({
    queryKey: ['photos', 1],
    queryFn: () => unsplashApi.getPhotos(1),
  })

  // Get openImage function from global store
  const openImage = useGalleryStore((state) => state.openImage)

  if (isLoading) {
    return <div className="text-white text-xl text-center mt-10">Loading images...</div>
  }

  if (error) {
    return (
      <div className="text-red-300 text-xl text-center mt-10">
        Error: {error.message}
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-10">
      {photos.map((photo) => (
        <button
          key={photo.id}
          onClick={() => openImage(photo)}   // <--- Open modal with this image
          className="overflow-hidden rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-400 group bg-slate-800"
        >
          <img
            src={photo.urls.small}
            alt={photo.description || 'Unsplash Image'}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </button>
      ))}
    </div>
  )
}

export default Gallery