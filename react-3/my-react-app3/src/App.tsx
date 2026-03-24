import './App.css'
import { useState } from 'react'
import SearchBar from './components/SearchBar'
import ImageList from './components/ImageList'
import { searchPhotos } from './api/unsplash'
import type { UnsplashPhoto } from './types/unsplash'

function App() {
  const [photos, setPhotos] = useState<UnsplashPhoto[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSearchSubmit(query: string) {
    const term = query.trim()
    if (!term) return

    setIsLoading(true)
    setError(null)

    try {
      const data = await searchPhotos({ query: term })
      setPhotos(data.results)
    } catch (err) {
      setError((err as Error).message)
      setPhotos([])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="app">
      <h1 className="app__title">Image Search</h1>
      <SearchBar onSearchSubmit={handleSearchSubmit} />
      {error && <p className="app__error">{error}</p>}
      <ImageList photos={photos} isLoading={isLoading} />
    </main>
  )
}

export default App
