import { useEffect, useState } from "react";
import { searchRecipes } from "../api/recipeApi";
import RecipeCard from "../components/RecipeCard";

type MealAPI = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

type Recipe = {
  id: string;
  title: string;
  image: string;
};

export default function Home() {
  const [query, setQuery] = useState("chicken");
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);

        const data = await searchRecipes(query);

        const formatted: Recipe[] = (data || []).map(
          (item: MealAPI) => ({
            id: item.idMeal,
            title: item.strMeal,
            image: item.strMealThumb,
          })
        );

        setRecipes(formatted);
      } catch (error) {
        console.error("Error fetching recipes:", error);
        setRecipes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [query]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "30px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "42px",
          fontWeight: "bold",
          marginBottom: "30px",
        }}
      >
        🍲 Recipe Finder
      </h1>


      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Search recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            width: "350px",
            padding: "12px 16px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            fontSize: "16px",
            outline: "none",
          }}
        />
      </div>

      {loading && (
        <p
          style={{
            textAlign: "center",
            fontSize: "18px",
          }}
        >
          Loading recipes...
        </p>
      )}

      {!loading && recipes.length === 0 && (
        <p
          style={{
            textAlign: "center",
            color: "#666",
            fontSize: "18px",
          }}
        >
          No recipes found 😢
        </p>
      )}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          justifyContent: "center",
        }}
      >
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
          />
        ))}
      </div>
    </div>
  );
}