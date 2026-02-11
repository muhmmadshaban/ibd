const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    location: {
        type: String
    },
    date: {
        type: Date,
        required: true
    },
    images: [{
        url: String,
        caption: String
    }],
    category: {
        type: String,
        enum: ['meetup', 'conference', 'workshop', 'webinar'],
        default: 'meetup'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);