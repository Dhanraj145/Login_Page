const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  lastLogin: { type: Date } // stores login time in DB
}, { timestamps: true }); // createdAt & updatedAt

module.exports = mongoose.model('User', userSchema);
