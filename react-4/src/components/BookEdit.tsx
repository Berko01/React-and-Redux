import { useState } from 'react'
import type { Book } from '../types/book'
import styles from './BookEdit.module.css'
import { useBooks } from '../context/BooksContext'

type BookEditProps = {
  book: Book
  onClose: () => void
}

function BookEdit({ book, onClose }: BookEditProps) {
  const [draftTitle, setDraftTitle] = useState(book.title)
  const [draftImage, setDraftImage] = useState(book.image)
  const { editBook } = useBooks()

  const handleSubmit = async (event: { preventDefault(): void }) => {
    event.preventDefault()

    const trimmedTitle = draftTitle.trim()
    if (!trimmedTitle) {
      return
    }

    await editBook(book.id, trimmedTitle, draftImage)
    onClose()
  }

  return (
    <form className={styles.bookEditForm} onSubmit={handleSubmit}>
      <div className={styles.bookEditFields}>
        <input
          type="text"
          className={styles.bookInput}
          value={draftTitle}
          onChange={(event) => setDraftTitle(event.target.value)}
          placeholder="Book title"
          required
        />
        <input
          type="url"
          className={styles.bookInput}
          value={draftImage}
          onChange={(event) => setDraftImage(event.target.value)}
          placeholder="Image URL"
        />
      </div>
      <button type="submit" className={styles.btnPrimary}>
        Save
      </button>
    </form>
  )
}

export default BookEdit
