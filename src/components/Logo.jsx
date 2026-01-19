import "./Logo.css";

export default function Logo({ size = "medium", animated = false }) {
  return (
    <div className={`logo logo-${size} ${animated ? 'logo-animated' : ''}`}>
      <svg
        viewBox="0 0 120 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-svg"
      >
        {/* Dragon silhouette */}
        <path
          d="M15 20C15 15 18 12 22 12C26 12 29 15 29 20C29 25 26 28 22 28C18 28 15 25 15 20Z"
          className="logo-dragon"
          fill="url(#dragonGradient)"
        />
        
        {/* Phoenix wing */}
        <path
          d="M35 15C35 15 40 10 45 12C50 14 48 18 45 20C42 22 38 20 35 15Z"
          className="logo-phoenix"
          fill="url(#phoenixGradient)"
        />
        
        {/* Unicorn horn */}
        <path
          d="M55 25L55 15L52 18L58 18L55 25Z"
          className="logo-unicorn"
          fill="url(#unicornGradient)"
        />
        
        {/* Griffin elements */}
        <circle cx="70" cy="20" r="3" className="logo-griffin" fill="url(#griffinGradient)" />
        <path
          d="M75 20C75 20 80 18 82 20C84 22 80 24 75 20Z"
          className="logo-griffin"
          fill="url(#griffinGradient)"
        />
        
        {/* Text */}
        <text
          x="90"
          y="25"
          className="logo-text"
          fill="url(#textGradient)"
        >
          Mythic
        </text>
        
        {/* Definitions */}
        <defs>
          <linearGradient id="dragonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5bc0be" />
            <stop offset="100%" stopColor="#6fffe9" />
          </linearGradient>
          
          <linearGradient id="phoenixGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          
          <linearGradient id="unicornGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#e879f9" />
          </linearGradient>
          
          <linearGradient id="griffinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
          
          <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e0e0e0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
