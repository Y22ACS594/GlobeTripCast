import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import CityCard from "../components/CityCard";
import { searchCities } from "../api/geoApi";
import myPhoto from "../assets/my-photo.jpg"; // ✅ Import your photo
import "./Home.css";

const Home = () => {
  const [cities, setCities] = useState([]);

  const handleSearch = async (query) => {
    const results = await searchCities(query);
    setCities(results);
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <header
        className="hero"
        style={{ "--profile-photo": `url(${myPhoto})` }} // ✅ Pass imported photo
      >
        <div className="hero-content">
          <h1>Weather App</h1>
          <p>
            Explore destinations, check weather, and plan your trip with our
            travel weather guide.
          </p>
          <SearchBar onSearch={handleSearch} />
        </div>
      </header>

      {/* Results Section */}
      <section className="results-section">
        {cities.length === 0 ? (
          <p className="message">Type a city name to search.</p>
        ) : (
          <div className="cities-list">
            {cities.map((city) => (
              <CityCard key={city.geonameId} city={city} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
