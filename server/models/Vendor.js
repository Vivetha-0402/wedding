const mongoose = require('mongoose');

const vendorSchema = new mongoose.Schema({
  name: String,
  type: { 
    type: String, 
    enum: ['Planner','Photographer','Makeup','Decoration','Outfits','Car Rental','Venue','Food & Catering'],
    required: true 
  },
  locality: String,
  price: Number,
  startingPrice: Number,
  rating: Number,
  reviews: Number,
  hasAward: Boolean,
  image: String,
  tagline: String,
  services: [String],
  weddingsDone: Number,
  capacity: Number,
  vehicleType: [String]
});

module.exports = mongoose.model('Vendor', vendorSchema);