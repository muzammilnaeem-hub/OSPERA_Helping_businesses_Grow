const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  role: { type: String, enum: ['supplier','consumer','investor','admin'], required: true },
  businessName: String,
  authorizedPerson: String,
  location: String,
  contact: String,
  primaryContact: String,
  secondaryContact: String,
  email: { type: String, required: true, unique: true },
  cnic: String,
  ntn: String,
  stn: String,
  investmentCapacity: String,
  monthlyBusiness: String,
  username: String,
  password: { type: String, required: true },
  status: { type: String, enum: ['pending','approved','rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
