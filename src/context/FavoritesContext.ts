import { createContext } from "react";
import type { Favorite } from "../types/recipe";

export type FavoritesContextType = {
  favorites: Favorite[];
  addFavorite: (item: Favorite) => void;
    removeFavorite: (id: string) => void;
};

export const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);