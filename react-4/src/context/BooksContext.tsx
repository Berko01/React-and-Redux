import { createContext, useContext, useState, useEffect } from 'react'
import {
  fetchBooks,
  createBook as createBookApi,
  updateBook as updateBookApi,
  deleteBook as deleteBookApi,
} from '../api/books'
import type { Book } from '../types/book'

type BooksContextType = {
  books: Book[]
  createBook: (title: string, image: string) => Promise<void>
  deleteBook: (id: string) => Promise<void>
  editBook: (id: string, nextTitle: string, nextImage: string) => Promise<void>
}

const BooksContext = createContext<BooksContextType | null>(null)

export function BooksProvider({ children }: { children: React.ReactNode }) {
  const [books, setBooks] = useState<Book[]>([])

  useEffect(() => {
    fetchBooks().then(setBooks)
  }, [])

  const createBook = async (title: string, image: string) => {
    await createBookApi(title, image)
    setBooks(await fetchBooks())
  }

  const deleteBook = async (id: string) => {
    await deleteBookApi(id)
    setBooks(await fetchBooks())
  }

  const editBook = async (id: string, nextTitle: string, nextImage: string) => {
    await updateBookApi(id, nextTitle, nextImage)
    setBooks(await fetchBooks())
  }

  return (
    <BooksContext.Provider value={{ books, createBook, deleteBook, editBook }}>
      {children}
    </BooksContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBooks() {
  const context = useContext(BooksContext)
  if (!context) throw new Error('useBooks must be used within BooksProvider')
  return context
}
