import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "./CityInfo.css";

// 📍 Custom red location icon (Google Maps style)
const locationIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png", // location pin PNG
  iconSize: [35, 35],
  iconAnchor: [17, 34],
});

function CityInfo() {
  const { cityName } = useParams();
  const [cityData, setCityData] = useState(null);
  const [coords, setCoords] = useState(null);

  useEffect(() => {
    if (!cityName) return;

    fetch(
      `https://nominatim.openstreetmap.org/search?city=${cityName}&format=json&limit=1`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.length > 0) {
          setCityData(data[0]);
          setCoords([parseFloat(data[0].lat), parseFloat(data[0].lon)]);
        } else {
          setCityData(null);
          setCoords(null);
        }
      })
      .catch((err) => console.error("Error fetching city:", err));
  }, [cityName]);

  // 🔹 Handle click → redirect to Google Maps
  const handleMarkerClick = () => {
    if (coords) {
      window.open(
        `https://www.google.com/maps?q=${coords[0]},${coords[1]}`,
        "_blank"
      );
    }
  };

  return (
    <div className="city-info-container">
      <div className="city-card">
        <h2>🏙 City Information</h2>
        {cityData ? (
          <>
            <p>
              <b>City:</b> {cityName}
            </p>
            <p>
              <b>Display Name:</b> {cityData.display_name}
            </p>
            <p>
              <b>Latitude:</b> {cityData.lat}
            </p>
            <p>
              <b>Longitude:</b> {cityData.lon}
            </p>

            <h3>🗺 Map</h3>
            {coords ? (
              <MapContainer
                center={coords}
                zoom={10}
                className="city-map"
                style={{ height: "400px", width: "100%" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                <Marker
                  position={coords}
                  icon={locationIcon}
                  eventHandlers={{ click: handleMarkerClick }}
                />
              </MapContainer>
            ) : (
              <p>📍 Location not available.</p>
            )}
          </>
        ) : (
          <p className="city-loading">Loading city info...</p>
        )}
      </div>
    </div>
  );
}

export default CityInfo;
