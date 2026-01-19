import { useState, useEffect } from "react";
import Logo from "./Logo.jsx";
import "./LoadingScreen.css";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Initializing mythological realm...");

  const loadingTexts = [
    "Initializing mythological realm...",
    "Summoning ancient creatures...",
    "Preparing magical courses...",
    "Enchanting user interface...",
    "Almost ready for adventure..."
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + 20;
        if (newProgress >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 500);
          return 100;
        }
        
        // Update loading text based on progress
        const textIndex = Math.floor(newProgress / 20);
        if (textIndex < loadingTexts.length) {
          setLoadingText(loadingTexts[textIndex]);
        }
        
        return newProgress;
      });
    }, 300);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-logo">
          <Logo size="xl" animated={true} />
        </div>
        
        <div className="loading-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="progress-percentage">{progress}%</div>
        </div>
        
        <div className="loading-text">{loadingText}</div>
        
        <div className="loading-creatures">
          <span className="loading-creature dragon">🐉</span>
          <span className="loading-creature phoenix">🦅</span>
          <span className="loading-creature unicorn">🦄</span>
          <span className="loading-creature griffin">🦁</span>
        </div>
      </div>
      
      <div className="loading-background">
        <div className="bg-particle particle-1"></div>
        <div className="bg-particle particle-2"></div>
        <div className="bg-particle particle-3"></div>
        <div className="bg-particle particle-4"></div>
        <div className="bg-particle particle-5"></div>
      </div>
    </div>
  );
}
