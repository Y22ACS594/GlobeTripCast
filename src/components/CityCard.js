import React from "react";
import { Link } from "react-router-dom";
import "./CityCard.css";

const CityCard = ({ city }) => {
  // ❌ Skip rendering if population is 0
  if (!city.population || city.population === 0) {
    return null;
  }

  return (
    <div className="city-card">
      <h3>
        {city.name}, <span className="country">{city.countryName}</span>
      </h3>
      <p>Population: {city.population.toLocaleString()}</p>
      <Link to={`/city/${city.geonameId}`}>
        <button className="view-button">View Details</button>
      </Link>
    </div>
  );
};

export default CityCard;