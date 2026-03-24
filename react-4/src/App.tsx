import styles from './App.module.css'
import BookCreate from './components/BookCreate'
import BookList from './components/BookList'

function App() {
  return (
    <main className={styles.appContainer}>
      <header className={styles.appHeader}>
        <h1>Book Manager</h1>
      </header>

      <BookList />

      <BookCreate />
    </main>
  )
}

export default App
