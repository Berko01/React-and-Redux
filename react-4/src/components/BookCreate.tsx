import { useState } from 'react'
import styles from './BookCreate.module.css'
import { useBooks } from '../context/BooksContext'

function BookCreate() {
  const [title, setTitle] = useState('')
  const [image, setImage] = useState('')
  const { createBook } = useBooks()

  const handleSubmit = async (event: { preventDefault(): void }) => {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const trimmedImage = image.trim()

    if (!trimmedTitle || !trimmedImage) {
      return
    }

    await createBook(trimmedTitle, trimmedImage)
    setTitle('')
    setImage('')
  }

  return (
    <section className={styles.createBookWrapper}>
      <h2>Create Book</h2>
      <form className={styles.createBookForm} onSubmit={handleSubmit}>
        <div className={styles.formField}>
          <label htmlFor="book-title">Book Title</label>
          <input
            id="book-title"
            className={styles.bookInput}
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter book title"
            required
          />
        </div>

        <div className={styles.formField}>
          <label htmlFor="book-image">Image URL</label>
          <input
            id="book-image"
            className={styles.bookInput}
            type="url"
            value={image}
            onChange={(event) => setImage(event.target.value)}
            placeholder="https://example.com/book.jpg"
            required
          />
        </div>

        <button type="submit" className={`${styles.btnPrimary} ${styles.btnSubmit}`}>
          Save Book
        </button>
      </form>
    </section>
  )
}

export default BookCreate
