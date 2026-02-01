const mongoose = require('mongoose');

const QueueSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  facility: { type: mongoose.Schema.Types.ObjectId, ref: 'Facility', required: true },
  queueNumber: { type: String, required: true },
  date: { type: Date, default: Date.now },
  serviceType: { type: String, required: true },
  status: {
    type: String,
    enum: ['waiting', 'served', 'cancelled', 'missed'],
    default: 'waiting'
  },
  estimatedTime: Date
});

module.exports = mongoose.model('Queue', QueueSchema);
