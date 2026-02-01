const mongoose = require('mongoose');

const FacilitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: {
    type: String,
    enum: ['Klinik Pertama', 'Faskes Rujukan', 'Kantor Cabang', 'Kantor Pusat'],
    required: true
  },
  address: { type: String, required: true },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number] // [longitude, latitude]
  },
  operationalHours: {
    open: String, // "08:00"
    close: String // "16:00"
  },
  services: [{ type: String }],
  contactNumber: String
});
FacilitySchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Facility', FacilitySchema);
