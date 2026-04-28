const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  checkIn: { type: Date, required: true },
  checkOut: { type: Date },
  location: {
    latitude: { type: Number },
    longitude: { type: Number }
  },
  ipAddress: { type: String },
  deviceInfo: { type: String },
  qrUsed: { type: String },
  status: { type: String, enum: ['present', 'late', 'absent'], default: 'present' }
});

module.exports = mongoose.model('Attendance', AttendanceSchema);