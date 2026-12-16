const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, match: /^\S+@\S+\.\S+$/ },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin'], default: 'admin' }
});

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['Rights', 'Scheme', 'Helpline', 'Organization'] },
  description: { type: String, required: true, trim: true, minlength: 20 },
  contactNumber: { type: String, default: '' },
  websiteLink: { type: String, default: '', match: [/^$|^https?:\/\/\S+\.\S+$/, 'Website link must be a valid URL'] },
  dateAdded: { type: Date, default: Date.now }
});

module.exports = {
  User: mongoose.model('User', userSchema),
  Resource: mongoose.model('Resource', resourceSchema)
};
