import { useState } from 'react'
import { useMovieList } from './useMovieList'
import List, { ListItem } from '../../components/List'
import { FiFilm, FiX, FiEdit2, FiCheck } from 'react-icons/fi'

const inputCls = 'border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300'
const inputInlineCls = 'border border-gray-200 rounded px-2 py-0.5 text-sm outline-none focus:ring-2 focus:ring-blue-300'

const MovieListPanel = () => {
  const { movies, editingId, editFields, setEditFields, add, remove, startEdit, confirmEdit, cancelEdit } = useMovieList()

  const [title, setTitle] = useState('')
  const [year, setYear] = useState('')

  const handleAdd = () => {
    if (!title.trim() || !year.trim()) return
    add(title.trim(), Number(year))
    setTitle('')
    setYear('')
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
        <FiFilm className="text-blue-500" />
        Movie List
      </h2>

      <div className="flex flex-col gap-3 bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <input type="text" placeholder="Movie title" value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} />
        <input type="number" placeholder="Year" value={year} onChange={(e) => setYear(e.target.value)} className={inputCls} />
        <button
          onClick={handleAdd}
          disabled={!title.trim() || !year.trim()}
          className="bg-blue-500 hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Add Movie
        </button>
      </div>

      <List>
        {movies.length === 0 && (
          <ListItem className="text-gray-400 italic">No movies yet.</ListItem>
        )}
        {movies.map((movie) => (
          <ListItem key={movie.id}>
            {editingId === movie.id ? (
              <>
                <input type="text" value={editFields.title} onChange={(e) => setEditFields((p) => ({ ...p, title: e.target.value }))} className={`flex-1 ${inputInlineCls}`} />
                <input type="number" value={editFields.year} onChange={(e) => setEditFields((p) => ({ ...p, year: e.target.value }))} className={`w-20 ${inputInlineCls}`} />
                <button onClick={confirmEdit} className="text-green-500 hover:text-green-600 p-1 rounded transition-colors"><FiCheck size={15} /></button>
                <button onClick={cancelEdit} className="text-gray-400 hover:text-gray-600 p-1 rounded transition-colors"><FiX size={15} /></button>
              </>
            ) : (
              <>
                <span className="flex-1 font-medium">{movie.title}</span>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{movie.year}</span>
                <button onClick={() => startEdit(movie.id, movie.title, movie.year)} className="text-gray-400 hover:text-blue-500 p-1 rounded transition-colors"><FiEdit2 size={13} /></button>
                <button onClick={() => remove(movie.id)} className="text-gray-400 hover:text-red-500 p-1 rounded transition-colors"><FiX size={15} /></button>
              </>
            )}
          </ListItem>
        ))}
      </List>
    </div>
  )
}

export default MovieListPanel
