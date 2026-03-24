import type { UnsplashPhoto } from '../types/unsplash'
import './ImageShow.css'

interface ImageShowProps {
  photo: UnsplashPhoto
}

function ImageShow({ photo }: ImageShowProps) {
  const altText = photo.alt_description ?? photo.description ?? 'Mock image'
  const description = photo.description ?? photo.alt_description ?? 'Untitled'

  return (
    <article className="image-card">
      <img className="image-card__img" src={photo.urls.small} alt={altText} />
      <div className="image-card__content">
        <p className="image-card__desc" title={description}>
          {description}
        </p>
        <a
          className="image-card__author"
          href={photo.user.links.html}
          target="_blank"
          rel="noreferrer"
        >
          {photo.user.name}
        </a>
      </div>
    </article>
  )
}

export default ImageShow
