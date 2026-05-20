export interface Recipe {
  id: string;
  title: string;
  image: string;
}

export type Favorite = {
  id: string;
  title: string;
  image: string;
};

export type ApiRecipe = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
};

export type RecipeDetails = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
};