import type { Book } from '../types/book'
import client from './client'

export async function fetchBooks(): Promise<Book[]> {
  const { data } = await client.get<Book[]>('/books')
  return data
}

export async function createBook(title: string, image: string): Promise<Book> {
  const { data } = await client.post<Book>('/books', { title, image })
  return data
}

export async function updateBook(id: string, title: string, image: string): Promise<Book> {
  const { data } = await client.put<Book>(`/books/${id}`, { id, title, image })
  return data
}

export async function deleteBook(id: string): Promise<void> {
  await client.delete(`/books/${id}`)
}
