import { useState, useMemo } from "react";
import "./Creatures.css";
import CreatureCard from "./CreatureCard.jsx";
import SearchFilter from "./SearchFilter.jsx";
import SkeletonLoader from "./SkeletonLoader.jsx";

export default function Creatures({ 
  creaturesData, 
  viewed, 
  onOpen, 
  favorites, 
  onToggleFavorite,
  loading = false 
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({ difficulty: "all", origin: "all" });

  const filteredCreatures = useMemo(() => {
    return creaturesData.filter((creature) => {
      // Search filter
      const matchesSearch = searchTerm === "" || 
        creature.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        creature.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        creature.course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        creature.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      // Difficulty filter
      const matchesDifficulty = filters.difficulty === "all" || 
        creature.difficulty === filters.difficulty;

      // Origin filter
      const matchesOrigin = filters.origin === "all" || 
        creature.origin === filters.origin;

      return matchesSearch && matchesDifficulty && matchesOrigin;
    });
  }, [creaturesData, searchTerm, filters]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
  };

  if (loading) {
    return (
      <section className="creatures-section">
        <div className="loading-header">
          <h2>🐉 Mythical Creatures</h2>
          <p>Loading amazing creatures...</p>
        </div>
        <div className="creatures">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <SkeletonLoader key={i} type="card" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="creatures-section">
      <div className="creatures-header">
        <h2>🐉 Mythical Creatures</h2>
        <p className="creatures-subtitle">
          Discover {creaturesData.length} legendary creatures from around the world
        </p>
      </div>
      
      <SearchFilter 
        onSearch={handleSearch}
        onFilter={handleFilter}
        totalCreatures={filteredCreatures.length}
      />
      
      <div className="creatures">
        {filteredCreatures.length > 0 ? (
          filteredCreatures.map((creature) => (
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
            <h3>No creatures found</h3>
            <p>Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        )}
      </div>
    </section>
  );
}
