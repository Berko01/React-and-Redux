import { useState } from 'react'
import type React from 'react'
import './SearchBar.css'

interface SearchBarProps {
  onSearchSubmit: (query: string) => void
}

function SearchBar({ onSearchSubmit }: SearchBarProps) {
  const [query, setQuery] = useState('')

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearchSubmit(query)
  }

  return (
    <header className="search-bar">
      <form className="search-bar__form" onSubmit={handleSubmit}>
        <input
          className="search-bar__input"
          type="text"
          placeholder="Search for photos..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button className="search-bar__button" type="submit">
          Search
        </button>
      </form>
    </header>
  )
}

export default SearchBar
