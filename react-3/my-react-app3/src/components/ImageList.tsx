import type { UnsplashPhoto } from '../types/unsplash'
import './ImageList.css'
import ImageShow from './ImageShow'

interface ImageListProps {
  photos: UnsplashPhoto[]
  isLoading: boolean
}

function ImageList({ photos, isLoading }: ImageListProps) {
  if (isLoading) {
    return <p className="image-list__empty">Loading...</p>
  }

  if (photos.length === 0) {
    return <p className="image-list__empty">No results found.</p>
  }

  return (
    <section className="image-list">
      {photos.map((photo) => (
        <ImageShow key={photo.id} photo={photo} />
      ))}
    </section>
  )
}

export default ImageList
