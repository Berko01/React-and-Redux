import { createSlice } from "@reduxjs/toolkit"

type PhotosState = {
  selectedAlbumId: number | null
}

const initialState: PhotosState = {
  selectedAlbumId: null,
}

const photosSlice = createSlice({
  name: "photos",
  initialState,
  reducers: {
    selectAlbum: (state, action: { payload: number | null }) => {
      state.selectedAlbumId = action.payload
    },
  },
})

export const { selectAlbum } = photosSlice.actions
export default photosSlice.reducer
