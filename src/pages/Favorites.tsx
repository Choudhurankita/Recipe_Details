import { useFavorites} from "..//context/userFavorites"
import RecipeCard from "../components/RecipeCard";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "#f3f4f6",
      }}
    >
      <h1
        style={{
          fontSize: "40px",
          marginBottom: "30px",
          textAlign: "center",
        }}
      >
        ❤️ Favorite Recipes
      </h1>

      {favorites.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          No favorite recipes yet.
        </p>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center",
          }}
        >
          {favorites.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
            />
          ))}
        </div>
      )}
    </div>
  );
}