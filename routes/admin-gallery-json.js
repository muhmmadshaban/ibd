const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { upload, cloudinary } = require('../config/cloudinary');
const { requireLogin } = require('../middleware/auth');

// Path to JSON file
const galleryDataPath = path.join(__dirname, '../data/gallery.json');

// Helper to read galleries
function getGalleries() {
    try {
        if (!fs.existsSync(galleryDataPath)) {
            // Create file if it doesn't exist
            fs.writeFileSync(galleryDataPath, JSON.stringify({ galleries: [] }, null, 2));
            return [];
        }
        const data = fs.readFileSync(galleryDataPath, 'utf8');
        return JSON.parse(data).galleries || [];
    } catch (error) {
        console.error('Error reading gallery.json:', error);
        return [];
    }
}

// Helper to save galleries
function saveGalleries(galleries) {
    try {
        fs.writeFileSync(galleryDataPath, JSON.stringify({ galleries }, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving gallery.json:', error);
        return false;
    }
}

// Generate next ID
function getNextId(galleries) {
    return galleries.length > 0 ? Math.max(...galleries.map(g => g.id)) + 1 : 1;
}

// ============ ADMIN LOGIN ============
router.get('/login', (req, res) => {
    if (req.session.admin) {
        return res.redirect('/admin/gallery');
    }
    res.render('login', {
        error: req.query.error
    });
});

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (email === 'admin@ibdindia.org' && password === 'Admin@123') {
        req.session.admin = { id: 1, name: 'Admin User', email };
        return res.redirect('/admin/gallery');
    }
    res.redirect('/admin/login?error=Invalid credentials');
});

router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/admin/login');
});

// ============ GALLERY MANAGEMENT ============

// List all galleries
router.get('/gallery', requireLogin, (req, res) => {
    const galleries = getGalleries();
    res.render('gallery/index', {
        title: 'Manage Gallery',
        galleries,
        admin: req.session.admin,
        success: req.query.success,
        error: req.query.error
    });
});

// Create gallery form
router.get('/gallery/create', requireLogin, (req, res) => {
    res.render('gallery/create', {
        title: 'Create Gallery',
        admin: req.session.admin
    });
});

// Create gallery with images - AUTO SAVE TO JSON
router.post('/gallery', requireLogin, upload.array('images', 20), async (req, res) => {
    try {
        const { title, description, location, eventDate, category } = req.body;
        
        // Get current galleries
        const galleries = getGalleries();
        
        // Process uploaded images
        const images = req.files.map((file, index) => ({
            url: file.path,
            public_id: file.filename,
            caption: req.body[`caption_${index}`] || '',
            uploadedAt: new Date().toISOString()
        }));

        // Create new gallery object
        const newGallery = {
            id: getNextId(galleries),
            title,
            description: description || '',
            location: location || '',
            date: eventDate || new Date().toISOString().split('T')[0],
            category: category || 'meetup',
            coverImage: images.length > 0 ? images[0].url : '',
            images,
            createdAt: new Date().toISOString()
        };

        // Add to galleries array
        galleries.push(newGallery);
        
        // Save to JSON file
        if (saveGalleries(galleries)) {
            res.redirect('/admin/gallery?success=Gallery created successfully');
        } else {
            // If JSON save fails, delete uploaded images from Cloudinary
            for (const img of images) {
                await cloudinary.uploader.destroy(img.public_id);
            }
            res.redirect('/admin/gallery?error=Failed to save gallery data');
        }
    } catch (error) {
        console.error(error);
        res.redirect('/admin/gallery?error=Failed to create gallery');
    }
});

// Edit gallery form
router.get('/gallery/:id/edit', requireLogin, (req, res) => {
    const galleries = getGalleries();
    const gallery = galleries.find(g => g.id === parseInt(req.params.id));
    
    if (!gallery) {
        return res.redirect('/admin/gallery?error=Gallery not found');
    }
    
    res.render('gallery/edit', {
        title: 'Edit Gallery',
        gallery,
        admin: req.session.admin
    });
});

// Update gallery
router.post('/gallery/:id', requireLogin, upload.array('new_images', 10), async (req, res) => {
    try {
        const galleries = getGalleries();
        const index = galleries.findIndex(g => g.id === parseInt(req.params.id));
        
        if (index === -1) {
            return res.redirect('/admin/gallery?error=Gallery not found');
        }

        const gallery = galleries[index];
        const { title, description, location, eventDate, category } = req.body;

        // Update basic info
        gallery.title = title;
        gallery.description = description || '';
        gallery.location = location || '';
        gallery.date = eventDate || gallery.date;
        gallery.category = category || gallery.category;

        // Add new images
        if (req.files && req.files.length > 0) {
            const newImages = req.files.map((file, index) => ({
                url: file.path,
                public_id: file.filename,
                caption: req.body[`new_caption_${index}`] || '',
                uploadedAt: new Date().toISOString()
            }));
            gallery.images.push(...newImages);
            // Update cover image if needed
            gallery.coverImage = gallery.images[0].url;
        }

        // Update captions
        if (req.body.captions) {
            const captions = JSON.parse(req.body.captions);
            gallery.images.forEach((img, idx) => {
                if (captions[idx] !== undefined) {
                    img.caption = captions[idx];
                }
            });
        }

        // Save to JSON
        galleries[index] = gallery;
        if (saveGalleries(galleries)) {
            res.redirect('/admin/gallery?success=Gallery updated successfully');
        } else {
            res.redirect(`/admin/gallery/${req.params.id}/edit?error=Failed to save changes`);
        }
    } catch (error) {
        console.error(error);
        res.redirect(`/admin/gallery/${req.params.id}/edit?error=Failed to update gallery`);
    }
});

// Delete single image
router.delete('/gallery/:galleryId/images/:imageId', requireLogin, async (req, res) => {
    try {
        const galleries = getGalleries();
        const galleryIndex = galleries.findIndex(g => g.id === parseInt(req.params.galleryId));
        
        if (galleryIndex === -1) {
            return res.status(404).json({ error: 'Gallery not found' });
        }

        const gallery = galleries[galleryIndex];
        const imageIndex = gallery.images.findIndex(img => img.public_id === req.params.imageId);
        
        if (imageIndex === -1) {
            return res.status(404).json({ error: 'Image not found' });
        }

        // Delete from Cloudinary
        await cloudinary.uploader.destroy(req.params.imageId);
        
        // Remove from array
        gallery.images.splice(imageIndex, 1);
        
        // Update cover image if needed
        if (gallery.images.length > 0) {
            gallery.coverImage = gallery.images[0].url;
        } else {
            gallery.coverImage = '';
        }

        // Save to JSON
        galleries[galleryIndex] = gallery;
        saveGalleries(galleries);

        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete image' });
    }
});

// Delete entire gallery
router.delete('/gallery/:id', requireLogin, async (req, res) => {
    try {
        const galleries = getGalleries();
        const galleryIndex = galleries.findIndex(g => g.id === parseInt(req.params.id));
        
        if (galleryIndex === -1) {
            return res.status(404).json({ error: 'Gallery not found' });
        }

        const gallery = galleries[galleryIndex];

        // Delete all images from Cloudinary
        for (const image of gallery.images) {
            await cloudinary.uploader.destroy(image.public_id);
        }

        // Remove from array
        galleries.splice(galleryIndex, 1);
        
        // Save to JSON
        saveGalleries(galleries);

        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete gallery' });
    }
});

module.exports = router;