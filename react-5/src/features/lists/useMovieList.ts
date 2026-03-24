import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState, AppDispatch } from '../../store'
import { addMovie, removeMovie, updateMovie } from '../../store/slices/moviesSlice'

export const useMovieList = () => {
  const dispatch = useDispatch<AppDispatch>()
  const movies = useSelector((state: RootState) => state.movies.items)

  const [editingId, setEditingId] = useState<number | null>(null)
  const [editFields, setEditFields] = useState({ title: '', year: '' })

  const add = (title: string, year: number) => {
    dispatch(addMovie({ title, year }))
  }

  const remove = (id: number) => {
    dispatch(removeMovie(id))
  }

  const startEdit = (id: number, title: string, year: number) => {
    setEditingId(id)
    setEditFields({ title, year: String(year) })
  }

  const confirmEdit = () => {
    if (!editingId || !editFields.title.trim() || !editFields.year.trim()) return
    dispatch(updateMovie({ id: editingId, title: editFields.title.trim(), year: Number(editFields.year) }))
    setEditingId(null)
  }

  const cancelEdit = () => setEditingId(null)

  return { movies, editingId, editFields, setEditFields, add, remove, startEdit, confirmEdit, cancelEdit }
}
