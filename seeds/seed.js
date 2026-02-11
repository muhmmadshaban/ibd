const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

// Import models
const Team = require('../models/Team');
const Event = require('../models/Event');
const Publication = require('../models/Publication');
const Resource = require('../models/Resource');
const About = require('../models/About');

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB connected for seeding');

        // Clear existing data
        await Team.deleteMany();
        await Event.deleteMany();
        await Publication.deleteMany();
        await Resource.deleteMany();
        await About.deleteMany();
        
        console.log('Cleared existing data');

        // Seed About
        await About.create({
            content: "IBD Patient Support Foundation (India), also known as IBD India, is a registered non-profit organization working to support persons with Inflammatory Bowel Diseases (IBD) in India. We also share our resources to support patients from other low and middle income countries around the world such as Nepal, Bangladesh and Ethiopia.",
            mission: "To empower every person affected by IBD in India with knowledge, support, and resources to live their best possible life while advocating for better healthcare access and policy changes.",
            vision: "A India where no one faces Inflammatory Bowel Disease alone – where every patient has access to affordable treatment, mental health support, and a community that understands and uplifts them."
        });
        console.log('About seeded');

        // Seed Team
        await Team.insertMany([
            {
                name: 'Founder Name',
                role: 'Founder & President',
                bio: 'Living with IBD since 2010, passionate about patient advocacy and community building.',
                order: 1,
                image: '/images/team/founder.jpg'
            },
            {
                name: 'Team Member 1',
                role: 'Mental Health Coordinator',
                bio: 'Clinical psychologist specializing in chronic illness support.',
                order: 2,
                image: '/images/team/team1.jpg'
            },
            {
                name: 'Team Member 2',
                role: 'Community Manager',
                bio: 'Managing WhatsApp and Facebook communities with 5000+ members.',
                order: 3,
                image: '/images/team/team2.jpg'
            }
        ]);
        console.log('Team seeded');

        // Seed Events
        await Event.insertMany([
            {
                title: 'Hyderabad Meetup - World IBD Day 2024',
                description: 'Community meetup celebrating World IBD Day in Hyderabad.',
                location: 'Hyderabad',
                date: new Date('2024-05-19'),
                images: [{ url: '/images/events/hyderabad-meetup.jpg', caption: 'Hyderabad Meetup' }],
                category: 'meetup'
            },
            {
                title: 'Bangalore Meetup - World IBD Day 2024',
                description: 'Community meetup celebrating World IBD Day in Bangalore.',
                location: 'Bangalore',
                date: new Date('2024-05-19'),
                images: [{ url: '/images/events/bangalore-meetup.jpg', caption: 'Bangalore Meetup' }],
                category: 'meetup'
            }
        ]);
        console.log('Events seeded');

        // Seed Publications
        await Publication.insertMany([
            {
                title: 'World Inflammatory Bowel Disease Day unites people worldwide',
                description: 'ETV Bharat coverage of World IBD Day 2024',
                type: 'news',
                url: 'https://www.etvbharat.com/en/!health/world-inflammatory-bowel-disease-day-unites-people-worldwide-in-their-fight-against-the-diseases-enn24051805904',
                source: 'ETV Bharat',
                publishedDate: new Date('2024-05-18'),
                featured: true
            },
            {
                title: 'Inflammatory Bowel Disease: Decoding how it affects children',
                description: 'Financial Express article on IBD in children',
                type: 'news',
                url: 'https://www.financialexpress.com/healthcare/wellness/inflammatory-bowel-disease-decoding-how-it-affects-children/3137939/',
                source: 'Financial Express',
                publishedDate: new Date('2024-05-15'),
                featured: true
            },
            {
                title: 'IBD India Newsletter - Q1 2025',
                description: 'Quarterly newsletter in English',
                type: 'pdf',
                fileUrl: '//img1.wsimg.com/blobby/go/c77177d4-d657-47b6-a2e1-455c5759ea5d/IBD-India-Newsletter-Q1-2025-English-PDF-Compr.pdf',
                publishedDate: new Date('2025-03-31'),
                featured: true
            },
            {
                title: 'IBD India Patrika - Q1 2025',
                description: 'Quarterly newsletter in Hindi',
                type: 'pdf',
                fileUrl: '//img1.wsimg.com/blobby/go/c77177d4-d657-47b6-a2e1-455c5759ea5d/IBD%20India%20Patrika%20Q1%202025.pdf',
                publishedDate: new Date('2025-03-31'),
                featured: true
            }
        ]);
        console.log('Publications seeded');

        // Seed Resources
        await Resource.insertMany([
            {
                title: 'WhatsApp - Women with IBD',
                description: 'A safe space for women to share experiences and find support.',
                type: 'whatsapp',
                link: 'https://chat.whatsapp.com/IP9qfctcbZdEG5WShlNhuF',
                buttonText: 'Join the group'
            },
            {
                title: 'Facebook - Persons with IBD',
                description: 'Our largest community of IBD warriors on Facebook.',
                type: 'whatsapp',
                link: 'https://www.facebook.com/groups/ibdindia',
                buttonText: 'Join the group'
            },
            {
                title: 'WhatsApp Community',
                description: 'Connect with IBD patients from across India.',
                type: 'whatsapp',
                link: 'https://chat.whatsapp.com/LJNTB2obXasLUqBR7kaEXf',
                buttonText: 'Join the group'
            },
            {
                title: 'Free Mental Health Care',
                description: 'Confidential counseling sessions with trained professionals. Available for patients and caregivers.',
                type: 'therapy',
                link: 'https://docs.google.com/forms/d/e/1FAIpQLSdqt2xJGyXB8DRdhxtzgRX8VNlHrDVzeH5ludP7CQxSzxxBIg/viewform',
                buttonText: 'Fill the form'
            },
            {
                title: 'Doctor Directory',
                description: 'Find IBD specialists and gastroenterologists near you. Curated list of trusted doctors across India.',
                type: 'doctor',
                link: 'https://ibd-doctors.vercel.app/',
                buttonText: 'Click Here'
            },
            {
                title: 'Donate Medicines',
                description: 'Help us provide essential medications to those who cannot afford them.',
                type: 'financial',
                link: 'https://docs.google.com/forms/d/e/1FAIpQLSeQwZw6oOazecbXaY3j4w8KuijDJIDDsrTOQgjB5VqYqFKcRw/viewform',
                buttonText: 'Fill the form'
            }
        ]);
        console.log('Resources seeded');

        console.log('✅ Database seeded successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();