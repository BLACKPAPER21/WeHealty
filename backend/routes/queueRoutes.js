const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createQueue, getActiveQueue, getQueueHistory, cancelQueue } = require('../controllers/queueController');

router.post('/', auth, createQueue);
router.get('/active', auth, getActiveQueue);
router.get('/history', auth, getQueueHistory);
router.get('/my', auth, getQueueHistory); // Alias for history
router.delete('/:id', auth, cancelQueue); // Changed to DELETE
router.patch('/:id/cancel', auth, cancelQueue); // Keep for backward compatibility

module.exports = router;
