import { useState } from 'react'
import { useSongList } from './useSongList'
import List, { ListItem } from '../../components/List'
import { FiMusic, FiX, FiEdit2, FiCheck } from 'react-icons/fi'

const inputCls = 'border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-300'
const inputInlineCls = 'border border-gray-200 rounded px-2 py-0.5 text-sm outline-none focus:ring-2 focus:ring-purple-300'

const SongListPanel = () => {
  const { songs, editingId, editFields, setEditFields, add, remove, startEdit, confirmEdit, cancelEdit } = useSongList()

  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')

  const handleAdd = () => {
    if (!title.trim() || !artist.trim()) return
    add(title.trim(), artist.trim())
    setTitle('')
    setArtist('')
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
        <FiMusic className="text-purple-500" />
        Song List
      </h2>

      <div className="flex flex-col gap-3 bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <input type="text" placeholder="Song title" value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} />
        <input type="text" placeholder="Artist" value={artist} onChange={(e) => setArtist(e.target.value)} className={inputCls} />
        <button
          onClick={handleAdd}
          disabled={!title.trim() || !artist.trim()}
          className="bg-purple-500 hover:bg-purple-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Add Song
        </button>
      </div>

      <List>
        {songs.length === 0 && (
          <ListItem className="text-gray-400 italic">No songs yet.</ListItem>
        )}
        {songs.map((song) => (
          <ListItem key={song.id}>
            {editingId === song.id ? (
              <>
                <input type="text" value={editFields.title} onChange={(e) => setEditFields((p) => ({ ...p, title: e.target.value }))} className={`flex-1 ${inputInlineCls}`} />
                <input type="text" value={editFields.artist} onChange={(e) => setEditFields((p) => ({ ...p, artist: e.target.value }))} className={`w-28 ${inputInlineCls}`} />
                <button onClick={confirmEdit} className="text-green-500 hover:text-green-600 p-1 rounded transition-colors"><FiCheck size={15} /></button>
                <button onClick={cancelEdit} className="text-gray-400 hover:text-gray-600 p-1 rounded transition-colors"><FiX size={15} /></button>
              </>
            ) : (
              <>
                <span className="flex-1 font-medium">{song.title}</span>
                <span className="text-xs text-gray-500">{song.artist}</span>
                <button onClick={() => startEdit(song.id, song.title, song.artist)} className="text-gray-400 hover:text-purple-500 p-1 rounded transition-colors"><FiEdit2 size={13} /></button>
                <button onClick={() => remove(song.id)} className="text-gray-400 hover:text-red-500 p-1 rounded transition-colors"><FiX size={15} /></button>
              </>
            )}
          </ListItem>
        ))}
      </List>
    </div>
  )
}

export default SongListPanel
