const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.render('resources/index', { title: 'Resources' });
});

router.get('/whatsapp', (req, res) => {
    res.render('resources/whatsapp', { title: 'WhatsApp Groups' });
});

router.get('/free-therapy', (req, res) => {
    res.render('resources/free-therapy', { title: 'Free Mental Health Care' });
});

router.get('/doctor-directory', (req, res) => {
    res.render('resources/doctor-directory', { title: 'Doctor Directory' });
});

router.get('/financial-aid', (req, res) => {
    res.render('resources/financial-aid', { title: 'Financial Aid' });
});

module.exports = router;