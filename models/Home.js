const mongoose = require("mongoose");

const homeSchema = new mongoose.Schema({
  title: String,
  price: Number,
  category: String,
  rooms: Number,
  floor: Number,
  totalFloors: Number,
  balconySize: String,
  renovated: Boolean,
  renovationCost: Number,
  space: Number,
  location: String,
  phone: String,
  images: [String]
}, { timestamps: true });

module.exports = mongoose.model("Home", homeSchema);
