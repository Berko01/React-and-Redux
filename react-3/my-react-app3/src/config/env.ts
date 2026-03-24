const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY as
  | string
  | undefined

if (!UNSPLASH_ACCESS_KEY) {
  throw new Error(
    'Missing VITE_UNSPLASH_ACCESS_KEY. Add it to your .env file.',
  )
}

export const env = {
  unsplashAccessKey: UNSPLASH_ACCESS_KEY,
}
