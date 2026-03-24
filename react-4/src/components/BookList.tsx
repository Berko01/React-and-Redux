import BookShow from './BookShow'
import styles from './BookList.module.css'
import { useBooks } from '../context/BooksContext'

function BookList() {
  const { books } = useBooks()

  return (
    <section className={styles.bookList} aria-label="Book list">
      {books.map((book) => (
        <BookShow key={book.id} book={book} />
      ))}
    </section>
  )
}

export default BookList
