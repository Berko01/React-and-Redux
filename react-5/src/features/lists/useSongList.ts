import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState, AppDispatch } from '../../store'
import { addSong, removeSong, updateSong } from '../../store/slices/songsSlice'

export const useSongList = () => {
  const dispatch = useDispatch<AppDispatch>()
  const songs = useSelector((state: RootState) => state.songs.items)

  const [editingId, setEditingId] = useState<number | null>(null)
  const [editFields, setEditFields] = useState({ title: '', artist: '' })

  const add = (title: string, artist: string) => {
    dispatch(addSong({ title, artist }))
  }

  const remove = (id: number) => {
    dispatch(removeSong(id))
  }

  const startEdit = (id: number, title: string, artist: string) => {
    setEditingId(id)
    setEditFields({ title, artist })
  }

  const confirmEdit = () => {
    if (!editingId || !editFields.title.trim() || !editFields.artist.trim()) return
    dispatch(updateSong({ id: editingId, title: editFields.title.trim(), artist: editFields.artist.trim() }))
    setEditingId(null)
  }

  const cancelEdit = () => setEditingId(null)

  return { songs, editingId, editFields, setEditFields, add, remove, startEdit, confirmEdit, cancelEdit }
}
