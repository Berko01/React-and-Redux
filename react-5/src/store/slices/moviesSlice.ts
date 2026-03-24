import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Movie {
  id: number
  title: string
  year: number
}

interface MoviesState {
  items: Movie[]
}

const initialState: MoviesState = {
  items: [
    { id: 1, title: 'Inception', year: 2010 },
    { id: 2, title: 'Interstellar', year: 2014 },
  ],
}

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    addMovie: (state, action: PayloadAction<{ title: string; year: number }>) => {
      const id = state.items.length > 0 ? Math.max(...state.items.map((m) => m.id)) + 1 : 1
      state.items.push({ id, ...action.payload })
    },
    removeMovie: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((m) => m.id !== action.payload)
    },
    updateMovie: (state, action: PayloadAction<{ id: number; title: string; year: number }>) => {
      const movie = state.items.find((m) => m.id === action.payload.id)
      if (movie) {
        movie.title = action.payload.title
        movie.year = action.payload.year
      }
    },
    resetMovies: (state) => {
      state.items = []
    },
  },
})

export const { addMovie, removeMovie, updateMovie, resetMovies } = moviesSlice.actions
export default moviesSlice.reducer
