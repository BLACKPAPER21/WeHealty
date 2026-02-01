const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createComplaint, getMyComplaints, getComplaintById } = require('../controllers/complaintController');

router.post('/', auth, createComplaint);
router.get('/', auth, getMyComplaints);
router.get('/:id', auth, getComplaintById);

module.exports = router;
