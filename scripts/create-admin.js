const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

const createAdmin = async () => {
    try {
        const admin = await User.findOne({ email: 'admin@gmail.com' });
        
        if (!admin) {
            await User.create({
                name: 'Admin',
                email: 'admin@gmail.com',
                password: 'Admin@123', // Change this!
                role: 'admin'
            });
            console.log('Admin user created');
            console.log('Email: admin@ibdindia.org');
            console.log('Password: Admin@123');
            console.log(' CHANGE THIS PASSWORD AFTER LOGIN!');
        } else {
            console.log('Admin already exists');
        }
        
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

createAdmin();