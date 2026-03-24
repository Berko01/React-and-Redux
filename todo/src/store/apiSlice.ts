import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Todo } from '@/types/Todo'

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001' }),
  tagTypes: ['Todo'],
  endpoints: (builder) => ({
    getTodos: builder.query<Todo[], void>({
      query: () => '/todos',
      providesTags: ['Todo'],
    }),
    createTodo: builder.mutation<Todo, Omit<Todo, 'id'>>({
      query: (todo) => ({ url: '/todos', method: 'POST', body: todo }),
      invalidatesTags: ['Todo'],
    }),
    deleteTodo: builder.mutation<void, string>({
      query: (id) => ({ url: `/todos/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Todo'],
    }),
    updateTodo: builder.mutation<Todo, { id: string; data: Partial<Omit<Todo, 'id'>> }>({
      query: ({ id, data }) => ({ url: `/todos/${id}`, method: 'PUT', body: data }),
      invalidatesTags: ['Todo'],
    }),
  }),
})

export const {
  useGetTodosQuery,
  useCreateTodoMutation,
  useDeleteTodoMutation,
  useUpdateTodoMutation,
} = api
