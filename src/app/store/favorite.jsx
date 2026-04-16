import { create } from "zustand";
import { persist } from "zustand/middleware";

const useFavorites = create(
  persist((set) => ({
    favorites: [],
    setFavorite: (id, breed) =>
      set((state) => ({
        favorites: [...state.favorites, { id: id, breed: breed }],
      })),
    removeFavorite: (id) =>
      set((state) => ({
        favorites: state.favorites.filter((favorite) => favorite.id !== id),
      })),
  })),
);
export default useFavorites;
