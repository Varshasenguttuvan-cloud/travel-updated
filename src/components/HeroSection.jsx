import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HeroSection.css";

function HeroSection() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!query) return;
    // Navigate to /destination page with query as state or URL param
    navigate("/destination", { state: { searchQuery: query } });
  };

  return (
    <section className="hero">
      <div className="hero-overlay">
        <h1 className="hero-title">India Tour Packages</h1>
        <p className="hero-subtitle">Where Every Experience Counts!</p>

        <div className="hero-search">
          <input
            type="text"
            placeholder="Enter Your Dream Destination!"
            className="hero-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button className="hero-search-btn" onClick={handleSearch}>
            Search
          </button>
        </div>

       
      </div>
    </section>
  );
}

export default HeroSection;
