const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

router.get('/', (req, res) => {
    res.render('contact/index', { title: 'Contact Us' });
});

router.get('/support', (req, res) => {
    res.render('contact/support', { title: 'Support Us' });
});

router.post('/submit', async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;
        await Contact.create({ name, email, phone, subject, message });
        res.redirect('/contact?success=true');
    } catch (error) {
        console.error(error);
        res.redirect('/contact?error=true');
    }
});

module.exports = router;