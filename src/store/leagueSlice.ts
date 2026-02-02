import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type League = "nba" | "nfl";

type LeagueState = {
  league: League;
};

const initialState: LeagueState = {
  league: "nba",
};

const leagueSlice = createSlice({
  name: "league",
  initialState,
  reducers: {
    setLeague: (state, action: PayloadAction<League>) => {
      state.league = action.payload;
    },
  },
});

export const { setLeague } = leagueSlice.actions;
export const leagueReducer = leagueSlice.reducer;
