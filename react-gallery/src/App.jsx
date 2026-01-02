import Gallery from './components/Gallery.jsx'
import ImageModal from './components/ImageModal.jsx'
import Feed from './components/Feed.jsx'

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="p-4 border-b border-slate-700">
        <h1 className="text-3xl font-bold">Unsplash Gallery</h1>
      </header>

      <main className="flex flex-col md:flex-row">
        <div className="flex-1">
          <Gallery />
        </div>
        <Feed />
      </main>

      <ImageModal />
    </div>
  )
}

export default App
