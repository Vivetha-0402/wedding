import React, { useState } from 'react';

const FilterPanel = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    locality: '', minPrice: '', maxPrice: '', minRating: '', minReviews: '', award: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(filters);
  };

  return (
    <div className="filter-panel">
      <h3>Filters</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Locality</label>
          <input
            type="text"
            name="locality"
            value={filters.locality}
            onChange={handleChange}
            placeholder="e.g. Koramangala"
          />
        </div>

        <div>
          <label>Price Range</label>
          <div className="price-range">
            <input
              type="number"
              name="minPrice"
              value={filters.minPrice}
              onChange={handleChange}
              placeholder="Min"
            />
            <span>—</span>
            <input
              type="number"
              name="maxPrice"
              value={filters.maxPrice}
              onChange={handleChange}
              placeholder="Max"
            />
          </div>
        </div>

        <div>
          <label>Min Rating</label>
          <select name="minRating" value={filters.minRating} onChange={handleChange}>
            <option value="">Any</option>
            <option value="4.0">4.0+</option>
            <option value="4.5">4.5+</option>
            <option value="4.8">4.8+</option>
          </select>
        </div>

        <div>
          <label>Min Reviews</label>
          <input
            type="number"
            name="minReviews"
            value={filters.minReviews}
            onChange={handleChange}
            placeholder="e.g. 10"
          />
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              name="award"
              checked={filters.award}
              onChange={handleChange}
            />
            WMG Award Winner Only
          </label>
        </div>

        <button type="submit">Apply Filters</button>
      </form>
    </div>
  );
};

export default FilterPanel;