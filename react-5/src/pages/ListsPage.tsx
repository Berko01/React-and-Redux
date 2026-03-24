import { useDispatch } from 'react-redux'
import { AppDispatch } from '../store'
import { resetMovies } from '../store/slices/moviesSlice'
import { resetSongs } from '../store/slices/songsSlice'
import MovieListPanel from '../features/lists/MovieListPanel'
import SongListPanel from '../features/lists/SongListPanel'
import { FiTrash2 } from 'react-icons/fi'

const ListsPage = () => {
  const dispatch = useDispatch<AppDispatch>()

  const handleResetBoth = () => {
    dispatch(resetMovies())
    dispatch(resetSongs())
  }

  return (
    <div className="flex flex-col gap-6 p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Lists</h1>
        <button
          onClick={handleResetBoth}
          className="flex items-center gap-1.5 text-sm font-medium text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors"
        >
          <FiTrash2 />
          Reset Both Lists
        </button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <MovieListPanel />
        <SongListPanel />
      </div>
    </div>
  )
}

export default ListsPage
