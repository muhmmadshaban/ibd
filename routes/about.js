const express = require('express');
const router = express.Router();
const Team = require('../models/Team');

router.get('/', (req, res) => {
    res.render('about/index', { title: 'About Us' });
});

router.get('/vision-mission', (req, res) => {
    res.render('about/vision-mission', { title: 'Vision & Mission' });
});

router.get('/team', async (req, res) => {
    try {
        const team = await Team.find().sort({ order: 1 });
        res.render('about/team', { title: 'Our Team', team });
    } catch (error) {
        console.error(error);
        res.render('about/team', { title: 'Our Team', team: [] });
    }
});

module.exports = router;