const mongoose = require('mongoose');

const SubscriptionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['monthly', 'limited'], required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  maxEntries: { type: Number }, // for limited type
  entriesUsed: { type: Number, default: 0 },
  active: { type: Boolean, default: true }
});

module.exports = mongoose.model('Subscription', SubscriptionSchema);