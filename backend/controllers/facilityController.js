const Facility = require('../models/Facility');

// @desc    Get all facilities
// @route   GET /api/facilities
// @access  Public
exports.getFacilities = async (req, res) => {
  try {
    const { type } = req.query;
    let query = {};

    if (type) {
      query.type = type;
    }

    const facilities = await Facility.find(query);
    res.json(facilities);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get facility by ID
// @route   GET /api/facilities/:id
// @access  Public
exports.getFacilityById = async (req, res) => {
  try {
    const facility = await Facility.findById(req.params.id);
    if (!facility) {
      return res.status(404).json({ msg: 'Facility not found' });
    }
    res.json(facility);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Facility not found' });
    }
    res.status(500).send('Server Error');
  }
};

// @desc    Get nearby facilities
// @route   GET /api/facilities/nearby
// @access  Public
exports.getFacilitiesNearby = async (req, res) => {
  const { lat, lng, radius } = req.query;

  try {
    const facilities = await Facility.find({
      location: {
        $near: {
          $geometry: {
             type: "Point",
             coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(radius) || 5000 // Default 5km
        }
      }
    });

    res.json(facilities);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
