const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['whatsapp', 'therapy', 'doctor', 'financial'],
        required: true
    },
    link: {
        type: String
    },
    buttonText: {
        type: String,
        default: 'Join Now'
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Resource', resourceSchema);