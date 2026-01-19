import "./CreatureCard.css";
import FavoriteButton from "./FavoriteButton.jsx";

export default function CreatureCard({ creature, viewed, onOpen, isFavorited, onToggleFavorite }) {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return '#4ade80';
      case 'Intermediate': return '#fbbf24';
      case 'Advanced': return '#f87171';
      case 'Expert': return '#c084fc';
      default: return '#5bc0be';
    }
  };

  return (
    <div
      className={`card ${viewed ? "viewed" : ""}`}
      onClick={() => onOpen(creature)}
    >
      <div className="card-header">
        <h3>{creature.name}</h3>
        <div className="card-header-actions">
          <div 
            className="difficulty-indicator"
            style={{ backgroundColor: getDifficultyColor(creature.difficulty) }}
          >
            {creature.difficulty}
          </div>
          <FavoriteButton
            creatureId={creature.id}
            isFavorited={isFavorited}
            onToggle={onToggleFavorite}
          />
        </div>
      </div>
      <p className="origin">{creature.origin}</p>
      <div className="course-info">
        <span className="course-title">{creature.course.title}</span>
        <span className="course-duration">{creature.course.duration}</span>
      </div>
      <div className="tags">
        {creature.tags.map((tag, index) => (
          <span key={index} className="tag">{tag}</span>
        ))}
      </div>
      <div className="card-footer">
        <div className="badge">{creature.course.level}</div>
        {viewed && <span className="viewed-indicator">✓ Viewed</span>}
      </div>
    </div>
  );
}
