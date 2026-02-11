const express = require('express');
const router = express.Router();
const Publication = require('../models/Publication');

router.get('/', async (req, res) => {
    try {
        const publications = await Publication.find().sort({ publishedDate: -1 });
        res.render('publications/index', { title: 'Publications', publications });
    } catch (error) {
        console.error(error);
        res.render('publications/index', { title: 'Publications', publications: [] });
    }
});

router.get('/news', async (req, res) => {
    try {
        const news = await Publication.find({ type: 'news' }).sort({ publishedDate: -1 });
        res.render('publications/news', { title: 'News', news });
    } catch (error) {
        console.error(error);
        res.render('publications/news', { title: 'News', news: [] });
    }
});

router.get('/pdf', async (req, res) => {
    try {
        const pdfs = await Publication.find({ type: 'pdf' }).sort({ publishedDate: -1 });
        res.render('publications/pdf', { title: 'PDF Resources', pdfs });
    } catch (error) {
        console.error(error);
        res.render('publications/pdf', { title: 'PDF Resources', pdfs: [] });
    }
});

module.exports = router;