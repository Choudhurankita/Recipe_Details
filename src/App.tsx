import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import RecipeDetails from "./pages/RecipeDetails";
import Favorites from "./pages/Favorites";

export default function App() {
  return (
    <div>

      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          gap: "20px",
          padding: "20px",
          background: "white",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <Link to="/">Home</Link>

        <Link to="/favorites">
          Favorites ❤️
        </Link>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/recipe/:id"
          element={<RecipeDetails />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />
      </Routes>
    </div>
  );
}
