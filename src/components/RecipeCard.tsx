import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/userFavorites"

type Props = {
  recipe: {
    id: string;
    title: string;
    image: string;
  };
};

export default function RecipeCard({ recipe }: Props) {
  const navigate = useNavigate();

  const { addFavorite } = useFavorites();

  return (
    <div
      style={{
        width: "300px",
        background: "white",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        transition: "0.3s",
      }}
    >
      <img
        src={recipe.image}
        alt={recipe.title}
        onClick={() => navigate(`/recipe/${recipe.id}`)}
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
          cursor: "pointer",
        }}
      />

      <div style={{ padding: "16px" }}>

        <h2
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            marginBottom: "10px",
          }}
        >
          {recipe.title}
        </h2>

        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >

          <button
            onClick={() => navigate(`/recipe/${recipe.id}`)}
            style={{
              flex: 1,
              padding: "10px",
              border: "none",
              borderRadius: "8px",
              background: "#2563eb",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            View
          </button>

          <button
            onClick={() => addFavorite(recipe)}
            style={{
              flex: 1,
              padding: "10px",
              border: "none",
              borderRadius: "8px",
              background: "#ef4444",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ❤️ Favorite
          </button>
        </div>
      </div>
    </div>
  );
}