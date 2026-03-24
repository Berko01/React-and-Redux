import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Song {
  id: number
  title: string
  artist: string
}

interface SongsState {
  items: Song[]
}

const initialState: SongsState = {
  items: [
    { id: 1, title: 'Bohemian Rhapsody', artist: 'Queen' },
    { id: 2, title: 'Hotel California', artist: 'Eagles' },
  ],
}

const songsSlice = createSlice({
  name: 'songs',
  initialState,
  reducers: {
    addSong: (state, action: PayloadAction<{ title: string; artist: string }>) => {
      const id = state.items.length > 0 ? Math.max(...state.items.map((s) => s.id)) + 1 : 1
      state.items.push({ id, ...action.payload })
    },
    removeSong: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((s) => s.id !== action.payload)
    },
    updateSong: (state, action: PayloadAction<{ id: number; title: string; artist: string }>) => {
      const song = state.items.find((s) => s.id === action.payload.id)
      if (song) {
        song.title = action.payload.title
        song.artist = action.payload.artist
      }
    },
    resetSongs: (state) => {
      state.items = []
    },
  },
})

export const { addSong, removeSong, updateSong, resetSongs } = songsSlice.actions
export default songsSlice.reducer
