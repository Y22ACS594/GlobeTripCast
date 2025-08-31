// src/api/geoApi.js
import axios from "axios";

const GEONAMES_USERNAME = process.env.REACT_APP_GEONAMES_USER;

/**
 * Search for cities by name
 * @param {string} cityName
 * @returns {Array} List of city results
 */
export const searchCities = async (cityName) => {
  if (!cityName) return [];

  try {
    const response = await axios.get(
      "http://api.geonames.org/searchJSON",
      {
        params: {
          q: cityName,
          maxRows: 10,
          featureClass: "P", // ✅ populated places
          username: GEONAMES_USERNAME,
        },
      }
    );

    return response.data.geonames || [];
  } catch (error) {
    console.error("❌ Error searching cities:", error.response?.data || error.message);
    return [];
  }
};

/**
 * Get city details by GeoNames ID
 * @param {string} geonameId
 * @returns {Object|null} City details
 */
export const getCityDetails = async (geonameId) => {
  if (!geonameId) return null;

  try {
    const response = await axios.get(
      "http://api.geonames.org/getJSON",
      {
        params: {
          geonameId,
          username: GEONAMES_USERNAME,
        },
      }
    );

    return response.data || null;
  } catch (error) {
    console.error("❌ Error fetching city details:", error.response?.data || error.message);
    return null;
  }
};