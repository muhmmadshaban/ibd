const express = require('express');
const router = express.Router();
const About = require('../models/About');
const Event = require('../models/Event');
const Publication = require('../models/Publication');
const Resource = require('../models/Resource');

// Home page
router.get('/', async (req, res) => {
    try {
        const about = await About.findOne();
        const events = await Event.find().sort({ date: -1 });
        const publications = await Publication.find().sort({ createdAt: -1 });
        const resources = await Resource.find({ isActive: true });
        
        res.render('index', {
            title: 'Home',
            about,
            events,
            publications,
            resources
        });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { title: 'Error', error });
    }
});

// 404 page
router.get('/404', (req, res) => {
    res.render('404', { title: 'Page Not Found' });
});

module.exports = router;