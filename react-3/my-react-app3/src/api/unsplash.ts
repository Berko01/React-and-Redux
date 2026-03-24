import { AxiosError } from 'axios'
import { httpClient } from './httpClient'
import type { UnsplashSearchPhotosResponse } from '../types/unsplash'

interface SearchPhotosParams {
  query: string
  page?: number
  perPage?: number
}

export async function searchPhotos({
  query,
  page = 1,
  perPage = 12,
}: SearchPhotosParams): Promise<UnsplashSearchPhotosResponse> {
  try {
    const response = await httpClient.get<UnsplashSearchPhotosResponse>(
      '/search/photos',
      {
        params: {
          query,
          page,
          per_page: perPage,
        },
      },
    )

    return response.data
  } catch (error) {
    if (error instanceof AxiosError) {
      const apiMessage = error.response?.data?.errors?.[0]
      throw new Error(apiMessage ?? 'Unsplash API request failed.')
    }
    throw new Error('Unexpected API error.')
  }
}
