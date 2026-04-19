const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  phone: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  personalInfo: {
    name: String,
    nickname: String,
    email: String,
    phone: String,
    gender: String,
    birthday: String,
    location: String,
    occupation: String,
    bio: String,
    interests: String,
    avatar: String
  },
  checkIns: [{
    buildingId: String,
    buildingName: String,
    checkInDate: {
      type: Date,
      default: Date.now
    },
    notes: String,
    photos: [String]
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', UserSchema);
