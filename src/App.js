import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CityDetails from "./pages/CityDetails";
import CityInfo from "./pages/CityInfo";
import "leaflet/dist/leaflet.css"
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/city/:id" element={<CityDetails />} />
        <Route path="/city-info/:cityName" element={<CityInfo />} />

      </Routes>
    </Router>
  );
};
export default App;