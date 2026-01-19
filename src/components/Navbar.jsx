import "./Navbar.css";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Navbar({ current, onChange, favoritesCount }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1>Mythical Creatures Explorer</h1>
      </div>
      
      <div className="nav-actions">
        <button 
          className={current === "home" ? "active" : ""} 
          onClick={() => onChange("home")}
        >
          🏠 Home
        </button>
        <button 
          className={current === "creatures" ? "active" : ""} 
          onClick={() => onChange("creatures")}
        >
          🐉 Creatures
        </button>
        <button 
          className={current === "favorites" ? "active" : ""} 
          onClick={() => onChange("favorites")}
        >
          ⭐ Favorites
          {favoritesCount > 0 && (
            <span className="favorites-count">{favoritesCount}</span>
          )}
        </button>
      </div>

      <div className="navbar-right">
        <ThemeToggle />
      </div>
    </nav>
  );
}
