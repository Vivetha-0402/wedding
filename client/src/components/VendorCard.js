// client/src/components/VendorCard.js
import React from 'react';

const VendorCard = ({ vendor, view }) => {
  return (
    <div className={`vendor-card ${view}-view`}>
      <img 
        src={vendor.image?.trim() || "https://via.placeholder.com/300x200.png?text=No+Image"} 
        alt={vendor.name}
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/300x200.png?text=Image+Error";
        }}
      />
      <div className="vendor-info">
        <h3>{vendor.name}</h3>
        <p className="tagline">{vendor.tagline}</p>
        <p><strong>📍 {vendor.locality}</strong></p>
        <p><strong>💰 Starting from ₹{vendor.startingPrice?.toLocaleString()}</strong></p>
        
        <div className="rating">
          ⭐ {vendor.rating} ({vendor.reviews} reviews)
        </div>

        {vendor.hasAward && <span className="award">🏆 WMG Award Winner</span>}

        {/* Contact Info */}
        {vendor.contact && (
          <div className="vendor-contact">
            <p>📞 <a href={`tel:${vendor.contact.phone}`}>{vendor.contact.phone}</a></p>
            <p>✉️ <a href={`mailto:${vendor.contact.email}`}>{vendor.contact.email}</a></p>
            <p>💬 <a href={`https://wa.me/${vendor.contact.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a></p>
            {vendor.contact.website && (
              <p>🌐 <a href={vendor.contact.website} target="_blank" rel="noopener noreferrer">
                Visit Website
              </a></p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorCard;