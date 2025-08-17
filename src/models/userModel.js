
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    mobile: {
        type: String,
        required: true,
        
        match: [/^\d{10}$/, 'Please enter a valid 10-digit mobile number']
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    emailOtp:{
        type :Number,
        default: null
    },
    userType: {  type: String,
        enum: ['ADMIN', 'USER'],
        default: 'USER' },  
    userStatus: {  type: String,
        enum: ['PENDING','CREATED', 'ACTIVE', "DELETED", "DEACTIVE"],
        default: 'PENDING' },
}, 
{ timestamps: true });

const User = mongoose.model('User', userSchema);
module.exports = User;
