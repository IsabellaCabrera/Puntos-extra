import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


interface Digimon {
  id: number;
  name: string;
  image: string;
}

interface InitialState {
  Digimon: Digimon[];
  favorites: Digimon[]
}

const initialState: InitialState = {
  Digimon: [],
  favorites: []
};


export const Digimonslice = createSlice({
  name: "Digimon",
  initialState,
  reducers: {
    savedigimon: (state, action: PayloadAction<Digimon[]>) => {
      state.Digimon = action.payload;
    },
     addFavoriteComment: (state, action: PayloadAction<Digimon>) => {
      state.favorites = [...state.favorites, action.payload];
    },
  },
});

export const { savedigimon, addFavoriteComment} = Digimonslice.actions;

export default Digimonslice.reducer;