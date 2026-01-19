import "./Modal.css";

export default function Modal({ creature, onClose }) {
  if (!creature) return null;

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
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{creature.name}</h2>
          <div 
            className="difficulty-badge"
            style={{ backgroundColor: getDifficultyColor(creature.difficulty) }}
          >
            {creature.difficulty}
          </div>
        </div>
        
        <div className="modal-body">
          <div className="info-section">
            <h3>Origin</h3>
            <p>{creature.origin}</p>
          </div>

          <div className="info-section">
            <h3>Description</h3>
            <p className="description">{creature.description}</p>
          </div>

          <div className="course-details">
            <h3>Course Information</h3>
            <div className="course-card">
              <div className="course-header">
                <h4>{creature.course.title}</h4>
                <span className="level-badge">{creature.course.level}</span>
              </div>
              <p className="course-summary">{creature.course.summary}</p>
              <div className="course-meta">
                <div className="meta-item">
                  <span className="meta-label">Duration:</span>
                  <span className="meta-value">{creature.course.duration}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Instructor:</span>
                  <span className="meta-value">{creature.course.instructor}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="tags-section">
            <h3>Tags</h3>
            <div className="tags">
              {creature.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="close-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
