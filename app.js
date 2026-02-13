const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const path = require('path');
const methodOverride = require('method-override');
const expressLayouts = require('express-ejs-layouts');
require('dotenv').config();

const app = express();

// Database connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.log('❌ MongoDB error:', err));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));
app.use(expressLayouts);
// 🚨 NUKE LAYOUTS FOR ADMIN ROUTES
app.use('/admin', (req, res, next) => {
    // Kill layouts at app level
    req.app.locals.layout = false;
    res.locals.layout = false;
    
    // Monkey patch render to force layout:false for admin
    const originalRender = res.render;
    res.render = function(view, options, callback) {
        options = options || {};
        options.layout = false;
        return originalRender.call(this, view, options, callback);
    };
    next();
});

// Session
app.use(session({
    secret: process.env.SESSION_SECRET || 'ibd_india_secret',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI
    }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 }
}));

// EJS setup - MULTIPLE VIEWS FOLDERS
app.set('view engine', 'ejs');
app.set('views', [
    path.join(__dirname, 'views'),        // Main website views
    path.join(__dirname, 'admin-views')   // Admin panel views
]);
app.set('layout', 'layout');
app.set("layout extractScripts", true);
app.set("layout extractStyles", true);

// Routes
const indexRouter = require('./routes/index');
const aboutRouter = require('./routes/about');
const resourcesRouter = require('./routes/resources');
const eventsRouter = require('./routes/events');
const contactRouter = require('./routes/contact');
const donateRouter = require('./routes/donate');
const galleryJsonRoutes = require('./routes/gallery-json');
const adminGalleryJsonRoutes = require('./routes/admin-gallery-json');
const publicationsRouter = require('./routes/publications');
const adminRoutes = require('./routes/admin');
const galleryRoutes = require('./routes/gallery');

app.use('/', indexRouter);
app.use('/gallery', galleryRoutes);
app.use('/about', aboutRouter);
app.use('/gallery', galleryJsonRoutes);
app.use('/admin', adminGalleryJsonRoutes);
app.use('/resources', resourcesRouter);
app.use('/events', eventsRouter);
app.use('/contact', contactRouter);
app.use('/donate', donateRouter);
app.use('/admin', adminRoutes);
app.use('/publications', publicationsRouter);

// 404 Handler
app.use((req, res) => {
    res.status(404).render('404', { title: 'Page Not Found' });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('error', { 
        title: 'Error',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});