import React from "react";
import { Link } from "react-router-dom";
import "./WeatherCard.css";

const WeatherCard = ({ cityId, cityName, forecast }) => {
  if (!forecast) return null;

  return (
    <div className="weather-card">
      {/* City Header */}
      <div className="weather-header">
        <h2>📍 {cityName}</h2>
        <div className="weather-actions">
          <Link to={`/city/${cityId}`}>
            <button className="city-info-btn">🏙 City Info</button>
          </Link>
        </div>
      </div>

      {/* Current Weather */}
      <div className="weather-main">
        <h1>{forecast.current?.temp?.toFixed(1)}°C</h1>
        <p className="weather-desc">
          {forecast.current?.weather?.[0]?.description}
        </p>
        <p className="weather-minmax">
          {forecast.daily?.[0]?.temp?.min?.toFixed(1)}° /{" "}
          {forecast.daily?.[0]?.temp?.max?.toFixed(1)}°
        </p>
      </div>

      {/* Extra Info */}
      <div className="weather-details">
        <p>
          <strong>🌡 Real Feel:</strong>{" "}
          {forecast.current?.feels_like?.toFixed(1)}°C
        </p>
        <p>
          <strong>💧 Humidity:</strong> {forecast.current?.humidity}%
        </p>
        <p>
          <strong>🌬 Wind:</strong> {forecast.current?.wind_speed} m/s
        </p>
        <p>
          <strong>📊 Pressure:</strong> {forecast.current?.pressure} hPa
        </p>
        <p>
          <strong>👁 Visibility:</strong>{" "}
          {(forecast.current?.visibility / 1000).toFixed(1)} km
        </p>
        <p>
          <strong>🌅 Sunrise:</strong>{" "}
          {new Date(forecast.current?.sunrise * 1000).toLocaleTimeString()}
        </p>
        <p>
          <strong>🌇 Sunset:</strong>{" "}
          {new Date(forecast.current?.sunset * 1000).toLocaleTimeString()}
        </p>
      </div>

      {/* Daily Forecast Grid */}
      <div className="forecast-grid">
        {forecast.daily?.slice(0, 7).map((day, index) => (
          <div className="forecast-card" key={index}>
            <p className="forecast-date">
              {new Date(day.dt * 1000).toLocaleDateString("en-US", {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
            </p>
            <p className="forecast-temp">
              {day.temp.min.toFixed(1)}° / {day.temp.max.toFixed(1)}°
            </p>
            <p className="forecast-desc">{day.weather[0].description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherCard;