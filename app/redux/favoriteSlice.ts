import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface House {
  id: number;
  title: string;
  description: string;
  image: string;
  rating: number;
  rooms: number;
  content?: string;
}

interface FavoriteState {
  items: House[];
}

const initialState: FavoriteState = {
  items: [], 
};

const favoriteSlice = createSlice({
  name: "favorite",
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<House>) => {
      if (!state.items.find((item) => item.id === action.payload.id)) {
        state.items.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<House>) => {
      state.items = state.items.filter((item) => item.id !== action.payload.id);
    },
    setFavorites: (state, action: PayloadAction<House[]>) => {
      state.items = action.payload;
    },
  },
});

export const { addFavorite, removeFavorite, setFavorites } = favoriteSlice.actions;
export default favoriteSlice.reducer;
