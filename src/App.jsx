
import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import Creatures from "./components/Creatures.jsx";
import Favorites from "./components/Favorites.jsx";
import Modal from "./components/Modal.jsx";
import { creaturesData } from "./data/creaturesData.js";

export default function App() {
  const [page, setPage] = useState("home");
  const [selected, setSelected] = useState(null);
  const [viewed, setViewed] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }

    const savedViewed = localStorage.getItem('viewed');
    if (savedViewed) {
      setViewed(JSON.parse(savedViewed));
    }
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Save viewed to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('viewed', JSON.stringify(viewed));
  }, [viewed]);

  const openCreature = (creature) => {
    setSelected(creature);
    if (!viewed.includes(creature.id)) {
      setViewed((prev) => [...prev, creature.id]);
    }
  };

  const toggleFavorite = (creatureId) => {
    setFavorites((prev) => {
      if (prev.includes(creatureId)) {
        return prev.filter(id => id !== creatureId);
      } else {
        return [...prev, creatureId];
      }
    });
  };

  const progress = Math.round((viewed.length / creaturesData.length) * 100);

  // Simulate loading for demonstration
  const simulateLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1000);
  };

  const handlePageChange = (newPage) => {
    if (newPage !== page) {
      simulateLoading();
      setPage(newPage);
    }
  };

  return (
    <div className="app">
      <Navbar 
        current={page} 
        onChange={handlePageChange}
        favoritesCount={favorites.length}
      />

      {page === "home" && (
        <Home progress={progress} />
      )}

      {page === "creatures" && (
        <Creatures 
          creaturesData={creaturesData}
          viewed={viewed}
          onOpen={openCreature}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          loading={loading}
        />
      )}

      {page === "favorites" && (
        <Favorites 
          creaturesData={creaturesData}
          favorites={favorites}
          viewed={viewed}
          onOpen={openCreature}
          onToggleFavorite={toggleFavorite}
          loading={loading}
        />
      )}

      <Modal creature={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
