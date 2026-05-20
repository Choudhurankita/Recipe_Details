import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRecipeById } from "../api/recipeApi";

type Recipe = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  [key: string]: string | undefined;
};

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      if (!id) return;
      const data = await getRecipeById(id);
      setRecipe(data);
    };

    fetchRecipe();
  }, [id]);

  const getIngredients = (recipe: Recipe) => {
    const list: string[] = [];

    for (let i = 1; i <= 20; i++) {
      const ing = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];

      if (ing && ing.trim()) {
        list.push(`${ing} - ${measure}`);
      }
    }

    return list;
  };

  if (!recipe) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        Loading...
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f1f5f9",
        padding: "30px",
      }}
    >
      <button
        onClick={() => navigate(-1)}
        style={{
          padding: "10px 15px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        ← Back
      </button>

      <div
        style={{
          maxWidth: "800px",
          margin: "auto",
          background: "white",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
      
        <div style={{ position: "relative" }}>
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            style={{
              width: "100%",
              height: "320px",
              objectFit: "cover",
            }}
          />

          <div
            style={{
              position: "absolute",
              bottom: "0",
              width: "100%",
              background:
                "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
              color: "white",
              padding: "20px",
            }}
          >
            <h1 style={{ fontSize: "28px", margin: 0 }}>
              {recipe.strMeal}
            </h1>
          </div>
        </div>

        <div style={{ padding: "25px" }}>

          <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
            <span
              style={{
                background: "#e2e8f0",
                padding: "6px 12px",
                borderRadius: "20px",
                fontSize: "13px",
              }}
            >
              🍽 {recipe.strCategory}
            </span>

            <span
              style={{
                background: "#e2e8f0",
                padding: "6px 12px",
                borderRadius: "20px",
                fontSize: "13px",
              }}
            >
              🌍 {recipe.strArea}
            </span>
          </div>

          <h2 style={{ marginBottom: "10px" }}>🥕 Ingredients</h2>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {getIngredients(recipe).map((item, i) => (
              <span
                key={i}
                style={{
                  background: "#f1f5f9",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "14px",
                }}
              >
                {item}
              </span>
            ))}
          </div>

          <h2 style={{ marginTop: "25px" }}>👨‍🍳 Steps</h2>

          <p
            style={{
              marginTop: "10px",
              lineHeight: "1.7",
              color: "#444",
              whiteSpace: "pre-line",
            }}
          >
            {recipe.strInstructions}
          </p>

        </div>
      </div>
    </div>
  );
}