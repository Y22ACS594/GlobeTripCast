import React, { useState } from "react";
import { FiSearch } from "react-icons/fi"; // ✅ import search icon
import "./SearchBar.css";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div className="searchbar-container">
      <form onSubmit={handleSubmit} className="searchbar-form">
        {/* 🔍 Search Icon */}
        <FiSearch className="search-icon" />

        <input
          type="text"
          placeholder="Enter city name..."
          value={query}
          onChange={handleInputChange}
          className="searchbar-input"
        />
        <button type="submit" className="searchbar-button">
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;