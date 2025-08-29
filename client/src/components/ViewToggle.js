import React from 'react';
import './ViewToggle.css';

const ViewToggle = ({ view, onViewChange }) => {
  return (
    <div className="view-toggle">
      <button className={view === 'grid' ? 'active' : ''} onClick={() => onViewChange('grid')}>Grid</button>
      <button className={view === 'list' ? 'active' : ''} onClick={() => onViewChange('list')}>List</button>
    </div>
  );
};

export default ViewToggle;