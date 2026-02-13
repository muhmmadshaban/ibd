const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        default: ''
    },
    location: {
        type: String,
        default: ''
    },
    eventDate: {
        type: Date,
        default: Date.now
    },
    category: {
        type: String,
        enum: ['meetup', 'conference', 'summit', 'workshop', 'awareness'],
        default: 'meetup'
    },
    images: [{
        url: String,
        public_id: String,
        caption: String,
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    }],
    isPublished: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Gallery', gallerySchema);