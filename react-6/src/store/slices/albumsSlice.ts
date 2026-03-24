import { createSlice } from "@reduxjs/toolkit"

type AlbumsState = {
  selectedUserId: number | null
}

const initialState: AlbumsState = {
  selectedUserId: null,
}

const albumsSlice = createSlice({
  name: "albums",
  initialState,
  reducers: {
    selectUser: (state, action: { payload: number | null }) => {
      state.selectedUserId = action.payload
    },
  },
})

export const { selectUser } = albumsSlice.actions
export default albumsSlice.reducer
