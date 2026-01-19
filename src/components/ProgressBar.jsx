import "./ProgressBar.css";

export default function ProgressBar({ value }) {
  return (
    <div className="progress">
      <div className="progress-header">
        <span>Exploration Progress</span>
        <strong>{value}%</strong>
      </div>
      <div className="bar">
        <div className="fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
