import { useState } from "react";
import "./FavoriteButton.css";

export default function FavoriteButton({ creatureId, isFavorited, onToggle }) {
  const [animating, setAnimating] = useState(false);

  const handleToggle = (e) => {
    e.stopPropagation();
    setAnimating(true);
    onToggle(creatureId);
    setTimeout(() => setAnimating(false), 300);
  };

  return (
    <button
      className={`favorite-button ${isFavorited ? 'favorited' : ''} ${animating ? 'animating' : ''}`}
      onClick={handleToggle}
      aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
    >
      <svg
        className="heart-icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
