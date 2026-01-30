const mongoose = require('mongoose');
const blacklistTokenSchema = new mongoose.Schema({
    tokenHash: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: 86400 // 24 hours
    }
  });

  module.exports = mongoose.model('BlacklistToken',blacklistTokenSchema);