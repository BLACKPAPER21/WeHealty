const Queue = require('../models/Queue');
const Facility = require('../models/Facility');

// @desc    Create a new queue ticket
// @route   POST /api/queues
// @access  Private
exports.createQueue = async (req, res) => {
  const { facilityId, serviceType } = req.body;

  try {
    // Check if user already has an active queue (waiting)
    const activeQueue = await Queue.findOne({
      user: req.user.id,
      status: 'waiting'
    });

    if (activeQueue) {
      return res.status(400).json({ msg: 'Anda masih memiliki antrean aktif.' });
    }

    const facility = await Facility.findById(facilityId);
    if (!facility) {
      return res.status(404).json({ msg: 'Facility not found' });
    }

    // Generate Queue Number (Simple logic: Count existing queues for today + 1)
    // In production, use a more robust counter or Redis
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const count = await Queue.countDocuments({
      facility: facilityId,
      date: { $gte: startOfDay }
    });

    const queueNumber = `${serviceType.charAt(0)}-${count + 1}`; // e.g., P-1

    const newQueue = new Queue({
      user: req.user.id,
      facility: facilityId,
      serviceType,
      queueNumber,
      estimatedTime: new Date(Date.now() + 30 * 60000) // Mock: +30 mins
    });

    const queue = await newQueue.save();

    // Populate facility details for response
    await queue.populate('facility', 'name location');

    res.json(queue);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get user's active queue
// @route   GET /api/queues/active
// @access  Private
exports.getActiveQueue = async (req, res) => {
  try {
    const queue = await Queue.findOne({
      user: req.user.id,
      status: 'waiting'
    }).populate('facility', 'name location operationalHours');

    if (!queue) {
      return res.status(200).json(null); // No active queue is not an error
    }

    res.json(queue);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get queue history
// @route   GET /api/queues/history
// @access  Private
exports.getQueueHistory = async (req, res) => {
  try {
    const queues = await Queue.find({ user: req.user.id })
      .populate('facility', 'name')
      .sort({ date: -1 });
    res.json(queues);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Cancel a queue
// @route   PATCH /api/queues/:id/cancel
// @access  Private
exports.cancelQueue = async (req, res) => {
    try {
        let queue = await Queue.findById(req.params.id);

        if(!queue) return res.status(404).json({msg: 'Queue not found'});

        // Ensure user owns the queue
        if(queue.user.toString() !== req.user.id) {
            return res.status(401).json({msg: 'Not authorized'});
        }

        queue.status = 'cancelled';
        await queue.save();

        res.json(queue);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}
