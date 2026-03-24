import { BooksProvider } from './context/BooksContext'

function Providers({ children }: { children: React.ReactNode }) {
  return <BooksProvider>{children}</BooksProvider>
}

export default Providers
