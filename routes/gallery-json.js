const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const galleryDataPath = path.join(__dirname, '../data/gallery.json');

function getGalleries() {
    try {
        if (!fs.existsSync(galleryDataPath)) {
            return [];
        }
        const data = fs.readFileSync(galleryDataPath, 'utf8');
        return JSON.parse(data).galleries || [];
    } catch (error) {
        console.error('Error reading gallery.json:', error);
        return [];
    }
}

// GET all galleries
router.get('/', (req, res) => {
    const galleries = getGalleries();
    
    // Sort by date (newest first)
    galleries.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    res.render('gallery', {
        title: 'Event Gallery',
        galleries,
        currentCategory: req.query.category || 'all'
    });
});

// GET single gallery
router.get('/:id', (req, res) => {
    const galleries = getGalleries();
    const gallery = galleries.find(g => g.id === parseInt(req.params.id));
    
    if (!gallery) {
        return res.status(404).render('404', { title: 'Gallery Not Found' });
    }
    
    res.render('gallery-single', {
        title: gallery.title,
        gallery
    });
});

// GET by category
router.get('/category/:category', (req, res) => {
    const galleries = getGalleries();
    const filtered = galleries.filter(g => g.category === req.params.category);
    
    res.render('gallery', {
        title: `${req.params.category} Gallery`,
        galleries: filtered,
        currentCategory: req.params.category
    });
});

module.exports = router;