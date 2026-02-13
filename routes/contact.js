const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
require('dotenv').config();

// GET contact page
router.get('/', (req, res) => {
    const success = req.query.success === 'true';
    const error = req.query.error === 'true';
    res.render('contact/index', { 
        title: 'Contact Us',
        success,
        error
    });
});

// GET support page
router.get('/support', (req, res) => {
    res.render('contact/support', { title: 'Support Us' });
});

// POST form submission - WORKING VERSION
router.post('/submit', async (req, res) => {
    console.log('='.repeat(50));
    console.log(' FORM SUBMITTED AT:', new Date().toLocaleString());
    console.log(' FORM DATA:', req.body);
    console.log('='.repeat(50));

    try {
        const { name, email, phone, subject, message } = req.body;

        // Validation
        if (!name || !email || !subject || !message) {
            console.log('Validation failed: Missing required fields');
            return res.redirect('/contact?error=true');
        }

        // Check environment variables
        console.log('EMAIL_USER:', process.env.EMAIL_USER);
        console.log('EMAIL_PASS exists:', !!process.env.EMAIL_PASS);
        console.log('EMAIL_PASS length:', process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length : 0);

        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.log('Email credentials missing in .env file');
            return res.redirect('/contact?error=true');
        }

        // Create transporter
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // Verify transporter
        await new Promise((resolve, reject) => {
            transporter.verify((error, success) => {
                if (error) {
                    console.log(' Transporter verification failed:', error);
                    reject(error);
                } else {
                    console.log('Transporter verified, ready to send emails');
                    resolve(success);
                }
            });
        });

        // 1. Email to Admin (YOU)
        const adminMailOptions = {
            from: `"IBD India Website" <${process.env.EMAIL_USER}>`,
            to: 'reachibdindia@gmail.com',
            replyTo: email,
            subject: `🔵 New Contact: ${subject} - ${name}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
                    <div style="background: #441c8a; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
                        <h2 style="margin: 0; font-family: 'Fjalla One', sans-serif;">New Contact Form Submission</h2>
                    </div>
                    <div style="padding: 20px;">
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td style="padding: 10px; background: #f6f6f6; font-weight: bold; width: 120px;">Name:</td>
                                <td style="padding: 10px; background: #f6f6f6;">${name}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; font-weight: bold;">Email:</td>
                                <td style="padding: 10px;"><a href="mailto:${email}" style="color: #441c8a;">${email}</a></td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; background: #f6f6f6; font-weight: bold;">Phone:</td>
                                <td style="padding: 10px; background: #f6f6f6;">${phone || 'Not provided'}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; font-weight: bold;">Subject:</td>
                                <td style="padding: 10px;"><span style="background: #441c8a; color: white; padding: 5px 10px; border-radius: 5px;">${subject}</span></td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; background: #f6f6f6; font-weight: bold; vertical-align: top;">Message:</td>
                                <td style="padding: 10px; background: #f6f6f6;">${message.replace(/\n/g, '<br>')}</td>
                            </tr>
                        </table>
                        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e0e0e0;">
                        <p style="color: #666; font-size: 12px; text-align: center;">
                            Sent from IBD India Website<br>
                            ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
                        </p>
                    </div>
                </div>
            `
        };

        // 2. Auto-reply to User
        const userMailOptions = {
            from: `"IBD Patient Support Foundation" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: 'Thank you for contacting IBD India',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
                    <div style="background: #441c8a; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
                        <h2 style="margin: 0; font-family: 'Fjalla One', sans-serif;">Thank You for Contacting Us</h2>
                    </div>
                    <div style="padding: 20px;">
                        <p>Dear <strong>${name}</strong>,</p>
                        <p>Thank you for reaching out to <strong>IBD Patient Support Foundation (India)</strong>.</p>
                        <p>We have received your message regarding:</p>
                        <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #441c8a; margin: 20px 0;">
                            <p style="margin: 0; font-style: italic;">"${message.substring(0, 150)}${message.length > 150 ? '...' : ''}"</p>
                        </div>
                        <p>Our team will review your inquiry and get back to you within <strong>24-48 hours</strong>.</p>
                        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e0e0e0;">
                        <p style="margin-bottom: 5px;"><strong>Warm regards,</strong></p>
                        <p style="margin-top: 0; color: #441c8a; font-weight: bold;">Team IBD India</p>
                        <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e0e0e0; text-align: center; font-size: 12px; color: #666;">
                            📍 3639/A, 4th B Main Road, Gayathri Nagar, Bangalore - 560021<br>
                            📧 <a href="mailto:reachibdindia@gmail.com" style="color: #441c8a;">reachibdindia@gmail.com</a>
                        </div>
                    </div>
                </div>
            `
        };

        // Send admin email
        console.log(' Sending admin email...');
        const adminInfo = await transporter.sendMail(adminMailOptions);
        console.log('Admin email sent:', adminInfo.messageId);

        // Send user email
        console.log('Sending user email...');
        const userInfo = await transporter.sendMail(userMailOptions);
        console.log('User email sent:', userInfo.messageId);

        console.log('Form processed successfully!');
        res.redirect('/contact?success=true');

    } catch (error) {
        console.log(' ERROR:', error);
        console.log(' ERROR MESSAGE:', error.message);
        console.log(' ERROR CODE:', error.code);
        console.log(' ERROR RESPONSE:', error.response);
        res.redirect('/contact?error=true');
    }
});

module.exports = router;