import { useState, useMemo } from "react";
import "./Favorites.css";
import CreatureCard from "./CreatureCard.jsx";
import SearchFilter from "./SearchFilter.jsx";
import SkeletonLoader from "./SkeletonLoader.jsx";

export default function Favorites({ 
  creaturesData, 
  favorites, 
  viewed, 
  onOpen, 
  onToggleFavorite,
  loading = false 
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({ difficulty: "all", origin: "all" });

  const favoriteCreatures = useMemo(() => {
    return creaturesData.filter(creature => favorites.includes(creature.id));
  }, [creaturesData, favorites]);

  const filteredFavorites = useMemo(() => {
    return favoriteCreatures.filter((creature) => {
      const matchesSearch = searchTerm === "" || 
        creature.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        creature.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        creature.course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        creature.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesDifficulty = filters.difficulty === "all" || 
        creature.difficulty === filters.difficulty;

      const matchesOrigin = filters.origin === "all" || 
        creature.origin === filters.origin;

      return matchesSearch && matchesDifficulty && matchesOrigin;
    });
  }, [favoriteCreatures, searchTerm, filters]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
  };

  if (loading) {
    return (
      <section className="favorites-section">
        <div className="favorites-header">
          <h2>⭐ Your Favorites</h2>
          <p>Loading your favorite creatures...</p>
        </div>
        <div className="favorites-grid">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonLoader key={i} type="card" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="favorites-section">
      <div className="favorites-header">
        <h2>⭐ Your Favorites</h2>
        <p className="favorites-count">
          {favoriteCreatures.length} {favoriteCreatures.length === 1 ? 'creature' : 'creatures'} saved
        </p>
      </div>

      {favoriteCreatures.length === 0 ? (
        <div className="empty-favorites">
          <div className="empty-icon">⭐</div>
          <h3>No favorites yet</h3>
          <p>Start exploring and save your favorite mythical creatures!</p>
          <button 
            className="explore-btn"
            onClick={() => window.location.hash = '#creatures'}
          >
            Explore Creatures
          </button>
        </div>
      ) : (
        <>
          {favoriteCreatures.length > 0 && (
            <SearchFilter 
              onSearch={handleSearch}
              onFilter={handleFilter}
              totalCreatures={filteredFavorites.length}
            />
          )}
          
          <div className="favorites-grid">
            {filteredFavorites.length > 0 ? (
              filteredFavorites.map((creature) => (
                <CreatureCard
                  key={creature.id}
                  creature={creature}
                  viewed={viewed.includes(creature.id)}
                  onOpen={onOpen}
                  isFavorited={favorites.includes(creature.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))
            ) : (
              <div className="no-results">
                <h3>No matching favorites</h3>
                <p>Try adjusting your search or filters to find your saved creatures.</p>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
