const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.render('donate/index', { title: 'Donate' });
});

module.exports = router;