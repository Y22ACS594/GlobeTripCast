import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCityDetails } from "../api/geoApi";
import { getWeather, getForecast } from "../api/weatherApi";
import "./CityDetails.css";

const CityDetails = () => {
  const { id } = useParams();
  const [city, setCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cityData = await getCityDetails(id);
        setCity(cityData);

        if (cityData?.lat && cityData?.lng && cityData.population > 0) {
          const [weatherData, forecastData] = await Promise.all([
            getWeather(cityData.lat, cityData.lng),
            getForecast(cityData.lat, cityData.lng),
          ]);
          setWeather(weatherData);
          setForecast(forecastData);
        }
      } catch (err) {
        console.error("❌ Error loading city details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!city) return <p>❌ City not found.</p>;

  const groupForecastByDay = (forecastList) => {
    return forecastList.reduce((acc, item) => {
      const date = new Date(item.dt * 1000).toLocaleDateString("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
      });
      acc[date] = acc[date] ? [...acc[date], item] : [item];
      return acc;
    }, {});
  };

  // 🖼 Get background image based on temperature/weather
  const getBackgroundImage = () => {
    if (!weather) return "";
    const temp = Math.round(weather.main.temp);
    const main = weather.weather[0].main.toLowerCase();

    if (main.includes("rain")) return "/images/rainy.jpeg";
    if (main.includes("cloud")) return "/images/cloudy.jpg";
    if (temp <= 10) return "/images/cold.jpeg";
    if (temp >= 35) return "/images/hot.jpeg";
    if (temp >= 20 && temp < 35) return "/images/sunny.jpg";
    return "/images/mild.jpeg";
  };

  return (
    <div className="city-details-container">
      {/* LEFT SIDE - TODAY */}
      {weather && (
        <div
          className="today-panel"
          style={{
            backgroundImage: `url(${getBackgroundImage()})`,
          }}
        >
          <div className="today-content">
            <h2 className="city-name">
              {city.name}, {city.countryName}
            </h2>
            <h1 className="temperature">{Math.round(weather.main.temp)}°C</h1>
            <p className="description">
              {weather.weather[0].main} ({weather.weather[0].description})
            </p>
            <p className="sub-info">
              Feels like {Math.round(weather.main.feels_like)}° •{" "}
              {Math.round(weather.main.temp_max)}° / {Math.round(weather.main.temp_min)}°
            </p>

            <div className="extra-info">
              <p>💧 Humidity: {weather.main.humidity}%</p>
              <p>🌬 Wind: {weather.wind.speed} m/s</p>
              <p>👀 Visibility: {(weather.visibility / 1000).toFixed(1)} km</p>
              <p>🌅 Sunrise: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}</p>
              <p>🌇 Sunset: {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}</p>
            </div>

            <Link to={`/city-info/${id}`} className="map-link">
              🗺 View City on Map
            </Link>
          </div>
        </div>
      )}

      {/* RIGHT SIDE - 7 DAY FORECAST */}
      <div className="forecast-panel">
        <h3>Next 7 Days</h3>
        <div className="forecast-list">
          {forecast?.list &&
            Object.entries(groupForecastByDay(forecast.list)).map(
              ([date, items], idx) => {
                const avgTemp =
                  items.reduce((sum, f) => sum + f.main.temp, 0) / items.length;

                return (
                  <div key={idx} className="forecast-card">
                    <h4>{date}</h4>
                    <p>🌡 {Math.round(avgTemp)}°C</p>
                    <p>{items[0].weather[0].description}</p>
                    <p>💧 {items[0].main.humidity}%</p>
                  </div>
                );
              }
            )}
        </div>
      </div>
    </div>
  );
};

export default CityDetails;
