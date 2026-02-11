const mongoose = require('mongoose');

const publicationSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    type: {
        type: String,
        enum: ['news', 'blog', 'pdf', 'journal'],
        required: true
    },
    url: {
        type: String
    },
    fileUrl: {
        type: String
    },
    source: {
        type: String
    },
    publishedDate: {
        type: Date,
        default: Date.now
    },
    featured: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Publication', publicationSchema);