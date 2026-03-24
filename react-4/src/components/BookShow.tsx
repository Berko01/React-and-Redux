import { useState } from 'react'
import type { Book } from '../types/book'
import BookEdit from './BookEdit'
import styles from './BookShow.module.css'
import { useBooks } from '../context/BooksContext'

type BookShowProps = {
  book: Book
}

function BookShow({ book }: BookShowProps) {
  const [isEditing, setIsEditing] = useState(false)
  const { deleteBook } = useBooks()

  const handleEditToggle = () => {
    setIsEditing((prev) => !prev)
  }

  return (
    <article className={styles.bookCard}>
      <div className={styles.bookCardActions}>
        <button type="button" className={styles.iconBtn} onClick={handleEditToggle} aria-label="Edit book">
          ✏️
        </button>
        <button type="button" className={`${styles.iconBtn} ${styles.iconBtnDelete}`} onClick={() => deleteBook(book.id)} aria-label="Delete book">
          ✕
        </button>
      </div>
      <hr className={styles.bookCardSeparator} />

      <img className={styles.bookCardImage} src={book.image} alt={book.title} />

      {isEditing ? (
        <BookEdit book={book} onClose={() => setIsEditing(false)} />
      ) : (
        <h3 className={styles.bookTitle}>{book.title}</h3>
      )}
    </article>
  )
}

export default BookShow
