const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

router.get('/', async (req, res) => {
    try {
        const events = await Event.find().sort({ date: -1 });
        res.render('events/index', { title: 'Events', events });
    } catch (error) {
        console.error(error);
        res.render('events/index', { title: 'Events', events: [] });
    }
});

router.get('/meetups', async (req, res) => {
    try {
        const events = await Event.find({ category: 'meetup' }).sort({ date: -1 });
        res.render('events/meetups', { title: 'Meetups Gallery', events });
    } catch (error) {
        console.error(error);
        res.render('events/meetups', { title: 'Meetups Gallery', events: [] });
    }
});

module.exports = router;