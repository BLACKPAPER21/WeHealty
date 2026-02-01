const express = require('express');
const router = express.Router();
const { getFacilities, getFacilityById, getFacilitiesNearby } = require('../controllers/facilityController');

router.get('/', getFacilities);
router.get('/nearby', getFacilitiesNearby);
router.get('/:id', getFacilityById);

module.exports = router;
