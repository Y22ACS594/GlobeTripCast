// src/api/weatherApi.js
import axios from "axios";

const OPENWEATHER_KEY = process.env.REACT_APP_OPENWEATHER_KEY; // put your API key in .env
const BASE_URL = "https://api.openweathermap.org/data/2.5";

/**
 * ✅ Get current weather for given coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object|null>} - Weather data or null if error
 */
export const getWeather = async (lat, lon) => {
  if (!lat || !lon) return null;

  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        units: "metric", // Celsius
        appid: OPENWEATHER_KEY,
      },
    });

    return response.data;
  } catch (error) {
    console.error("❌ Error fetching current weather:", error.response?.data || error.message);
    return null;
  }
};

/**
 * ✅ Get 5-day / 3-hour forecast for given coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object|null>} - Forecast data or null if error
 */
export const getForecast = async (lat, lon) => {
  if (!lat || !lon) return null;

  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        lat,
        lon,
        units: "metric",
        appid: OPENWEATHER_KEY,
      },
    });

    return response.data;
  } catch (error) {
    console.error("❌ Error fetching forecast:", error.response?.data || error.message);
    return null;
  }
};