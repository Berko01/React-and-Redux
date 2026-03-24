import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { User } from '@/types/user'
import type { Album } from '@/types/album'
import type { Photo } from '@/types/photo'

const providesUsersAlbumsTags = (albums: Album[] | undefined, userId: number) => [
  { type: 'UsersAlbums' as const, id: userId },
  ...(albums?.map((album) => ({ type: 'Album' as const, id: album.id })) ?? []),
]

const providesAlbumPhotosTags = (photos: Photo[] | undefined, albumId: number) => [
  { type: 'AlbumPhotos' as const, id: albumId },
  ...(photos?.map((photo) => ({ type: 'Photo' as const, id: photo.id })) ?? []),
]

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL }),
  tagTypes: ['User', 'Album', 'UsersAlbums', 'Photo', 'AlbumPhotos'],
  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => '/users',
      providesTags: ['User'],
    }),
    createUser: builder.mutation<User, Omit<User, 'id'>>({
      query: (user) => ({ url: '/users', method: 'POST', body: user }),
      invalidatesTags: ['User'],
    }),
    deleteUser: builder.mutation<void, number>({
      query: (id) => ({ url: `/users/${id}`, method: 'DELETE' }),
      invalidatesTags: ['User'],
    }),

    getAlbumsByUser: builder.query<Album[], number>({
      query: (userId) => `/albums?userId=${userId}`,
      providesTags: (result, _error, userId) => providesUsersAlbumsTags(result, userId),
    }),
    createAlbum: builder.mutation<Album, Omit<Album, 'id'>>({
      query: (album) => ({ url: '/albums', method: 'POST', body: album }),
      invalidatesTags: (_result, _error, album) => [{ type: 'UsersAlbums', id: album.userId }],
    }),
    deleteAlbum: builder.mutation<void, { id: number; userId: number }>({
      query: ({ id }) => ({ url: `/albums/${id}`, method: 'DELETE' }),
      invalidatesTags: (_result, _error, { id, userId }) => [
        { type: 'Album', id },
        { type: 'UsersAlbums', id: userId },
      ],
    }),

    getPhotosByAlbum: builder.query<Photo[], number>({
      query: (albumId) => `/photos?albumId=${albumId}`,
      providesTags: (result, _error, albumId) => providesAlbumPhotosTags(result, albumId),
    }),
    createPhoto: builder.mutation<Photo, Omit<Photo, 'id'>>({
      query: (photo) => ({ url: '/photos', method: 'POST', body: photo }),
      invalidatesTags: (_result, _error, photo) => [{ type: 'AlbumPhotos', id: photo.albumId }],
    }),
    deletePhoto: builder.mutation<void, { id: number; albumId: number }>({
      query: ({ id }) => ({ url: `/photos/${id}`, method: 'DELETE' }),
      invalidatesTags: (_result, _error, { id, albumId }) => [
        { type: 'Photo', id },
        { type: 'AlbumPhotos', id: albumId },
      ],
    }),
  }),
})

export const {
  useGetUsersQuery,
  useCreateUserMutation,
  useDeleteUserMutation,
  useGetAlbumsByUserQuery,
  useCreateAlbumMutation,
  useDeleteAlbumMutation,
  useGetPhotosByAlbumQuery,
  useCreatePhotoMutation,
  useDeletePhotoMutation,
} = api
