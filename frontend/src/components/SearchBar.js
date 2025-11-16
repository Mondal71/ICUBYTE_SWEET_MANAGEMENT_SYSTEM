import React, { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch }) => {
  const [filters, setFilters] = useState({
    name: '',
    category: '',
    minPrice: '',
    maxPrice: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(filters);
  };

  const handleClear = () => {
    const clearedFilters = {
      name: '',
      category: '',
      minPrice: '',
      maxPrice: '',
    };
    setFilters(clearedFilters);
    onSearch(clearedFilters);
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit}>
        <div className="search-row">
          <div className="search-group">
            <label htmlFor="name">Search by Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={filters.name}
              onChange={handleChange}
              placeholder="Enter sweet name..."
            />
          </div>

          <div className="search-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={filters.category}
              onChange={handleChange}
            >
              <option value="">All Categories</option>
              <option value="chocolate">Chocolate</option>
              <option value="candy">Candy</option>
              <option value="cake">Cake</option>
              <option value="cookie">Cookie</option>
              <option value="ice-cream">Ice Cream</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="search-group">
            <label htmlFor="minPrice">Min Price</label>
            <input
              type="number"
              id="minPrice"
              name="minPrice"
              value={filters.minPrice}
              onChange={handleChange}
              step="0.01"
              min="0"
              placeholder="0.00"
            />
          </div>

          <div className="search-group">
            <label htmlFor="maxPrice">Max Price</label>
            <input
              type="number"
              id="maxPrice"
              name="maxPrice"
              value={filters.maxPrice}
              onChange={handleChange}
              step="0.01"
              min="0"
              placeholder="999.99"
            />
          </div>
        </div>

        <div className="search-actions">
          <button type="submit" className="btn-search">
            Search
          </button>
          <button type="button" className="btn-clear" onClick={handleClear}>
            Clear
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;

