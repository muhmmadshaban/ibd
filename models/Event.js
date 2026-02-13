const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Event title is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Event description is required'],
        trim: true
    },
    location: {
        type: String,
        required: [true, 'Event location is required'],
        trim: true
    },
    date: {
        type: Date,
        required: [true, 'Event date is required']
    },
    category: {
        type: String,
        enum: ['meetup', 'conference', 'summit', 'workshop', 'webinar'],
        default: 'meetup'
    },
    images: [{
        url: String,
        public_id: String,
        caption: String,
        isPrimary: { type: Boolean, default: false }
    }],
    coverImage: {
        type: String,
        default: '/images/event-placeholder.jpg'
    },
    gallery: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Gallery'
    },
    featured: {
        type: Boolean,
        default: false
    },
    registrationLink: String,
    eventLink: String,
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, {
    timestamps: true
});

// Pre-save middleware to set cover image
eventSchema.pre('save', function(next) {
    if (this.images && this.images.length > 0) {
        const primary = this.images.find(img => img.isPrimary);
        this.coverImage = primary ? primary.url : this.images[0].url;
    }
    next();
});

module.exports = mongoose.model('Event', eventSchema);