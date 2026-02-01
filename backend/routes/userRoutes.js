const express = require('express');
const router = express.Router();

router.put('/profile', (req, res) => res.send('Update profile endpoint'));
router.post('/family', (req, res) => res.send('Add family endpoint'));
router.get('/family', (req, res) => res.send('List family endpoint'));

module.exports = router;
