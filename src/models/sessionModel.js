
const mongoose = require('mongoose');
const crypto = require('crypto');

const sessionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    refreshToken: {
        type: String,
        required: true
    },
    deviceType: {
        type: String, // e.g., "mobile", "desktop", "tablet"
        required: true
    },
    userAgent: {
        type: String, // Browser info
        required: true
    },
    ipAddress: {
        type: String, // IP address of login
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: '7d' // Auto-delete after 7 days
    }
});

// Encrypt the refresh token before saving
sessionSchema.pre('save', function (next) {
    this.refreshToken = crypto.createHash('sha256').update(this.refreshToken).digest('hex');
    next();
});

const Session = mongoose.model('Session', sessionSchema);
module.exports = Session;
