export interface UnsplashPhoto {
  id: string
  description: string | null
  alt_description: string | null
  urls: {
    raw: string
    full: string
    regular: string
    small: string
    thumb: string
  }
  user: {
    name: string
    links: {
      html: string
    }
  }
}

export interface UnsplashSearchPhotosResponse {
  total: number
  total_pages: number
  results: UnsplashPhoto[]
}
