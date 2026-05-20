import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between p-4 bg-gray-100 shadow">
      <h1 className="font-bold text-xl">🍲 Recipe App</h1>

      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites ❤️</Link>
      </div>
    </nav>
  );
}