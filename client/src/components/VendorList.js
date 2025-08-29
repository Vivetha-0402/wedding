import React from 'react';
import VendorCard from './VendorCard';
import './VendorList.css';

const VendorList = ({ vendors, loading, view }) => {
  if (loading) return <p className="loading">Loading vendors...</p>;
  return (
    <div className="vendor-list">
      {vendors.map(v => <VendorCard key={v._id} vendor={v} view={view} />)}
    </div>
  );
};

export default VendorList;