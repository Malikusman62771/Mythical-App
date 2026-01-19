import "./SkeletonLoader.css";

export default function SkeletonLoader({ type = "card" }) {
  if (type === "card") {
    return (
      <div className="skeleton-card">
        <div className="skeleton-header">
          <div className="skeleton-title"></div>
          <div className="skeleton-badge"></div>
        </div>
        <div className="skeleton-text skeleton-origin"></div>
        <div className="skeleton-text skeleton-course"></div>
        <div className="skeleton-tags">
          <div className="skeleton-tag"></div>
          <div className="skeleton-tag"></div>
          <div className="skeleton-tag"></div>
        </div>
        <div className="skeleton-footer">
          <div className="skeleton-badge"></div>
          <div className="skeleton-text"></div>
        </div>
      </div>
    );
  }

  if (type === "modal") {
    return (
      <div className="skeleton-modal">
        <div className="skeleton-modal-header">
          <div className="skeleton-modal-title"></div>
          <div className="skeleton-modal-badge"></div>
        </div>
        <div className="skeleton-modal-body">
          <div className="skeleton-section">
            <div className="skeleton-section-title"></div>
            <div className="skeleton-text skeleton-long"></div>
          </div>
          <div className="skeleton-section">
            <div className="skeleton-section-title"></div>
            <div className="skeleton-text skeleton-long"></div>
            <div className="skeleton-text skeleton-medium"></div>
            <div className="skeleton-text skeleton-short"></div>
          </div>
        </div>
      </div>
    );
  }

  return <div className="skeleton-text skeleton-long"></div>;
}
