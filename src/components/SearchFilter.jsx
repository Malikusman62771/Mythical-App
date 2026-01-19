import { useState } from "react";
import "./SearchFilter.css";

export default function SearchFilter({ onSearch, onFilter, totalCreatures }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedOrigin, setSelectedOrigin] = useState("all");

  const difficulties = ["all", "Beginner", "Intermediate", "Advanced", "Expert"];
  const origins = ["all", "Greek Mythology", "European Mythology", "Global Mythology", "Middle Eastern Mythology", "Norse Mythology", "Egyptian Mythology"];

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleDifficultyFilter = (difficulty) => {
    setSelectedDifficulty(difficulty);
    onFilter({ difficulty, origin: selectedOrigin });
  };

  const handleOriginFilter = (origin) => {
    setSelectedOrigin(origin);
    onFilter({ difficulty: selectedDifficulty, origin });
  };

  return (
    <div className="search-filter">
      <div className="search-section">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search creatures, courses, or tags..."
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
          />
          <div className="search-icon">🔍</div>
        </div>
        <div className="results-count">
          {totalCreatures} creatures found
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-group">
          <label>Difficulty:</label>
          <div className="filter-buttons">
            {difficulties.map((difficulty) => (
              <button
                key={difficulty}
                className={`filter-btn ${selectedDifficulty === difficulty ? "active" : ""}`}
                onClick={() => handleDifficultyFilter(difficulty)}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label>Origin:</label>
          <div className="filter-buttons">
            {origins.map((origin) => (
              <button
                key={origin}
                className={`filter-btn ${selectedOrigin === origin ? "active" : ""}`}
                onClick={() => handleOriginFilter(origin)}
              >
                {origin}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
