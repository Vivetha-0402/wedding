import React from 'react';
import './VendorTabs.css';

const VendorTabs = ({ activeType, onTypeChange }) => {
  const types = ['Planner', 'Photographer', 'Makeup', 'Decoration', 'Outfits', 'Car Rental', 'Venue'];

  return (
    <div className="vendor-tabs">
      {types.map(type => (
        <button
          key={type}
          className={activeType === type ? 'active' : ''}
          onClick={() => onTypeChange(type)}
        >
          {type}
        </button>
      ))}
    </div>
  );
};

export default VendorTabs;