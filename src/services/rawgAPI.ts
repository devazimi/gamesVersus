import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const rawgAPI = createApi({
  reducerPath: "rawgAPI",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.rawg.io/api/" }),
  endpoints: (builder) => ({
    searchGames: builder.query({
      query: (searchTerm) => {
        const term = searchTerm || "";
        return `games?key=${import.meta.env.VITE_RAWG_KEY}&search=${term}`;
      },
    }),
    gameDetails: builder.query({
      query: (id) => `games/${id}?key=${import.meta.env.VITE_RAWG_KEY}`,
    }),
  }),
});

export const { useSearchGamesQuery, useGameDetailsQuery } = rawgAPI;
