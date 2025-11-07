const express = require('express');
const { sendContactFormEmail, sendContactConfirmationEmail } = require('../utils/emailService');

const router = express.Router();

// Contact form submission
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    console.log('📧 Contact form submission:', { name, email, subject });

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }

    // Send email to admin
    try {
      await sendContactFormEmail({ name, email, subject, message });
    } catch (emailError) {
      console.error('❌ Failed to send contact email:', emailError);
      return res.status(500).json({ error: 'Failed to send message. Please try again later.' });
    }

    // Send confirmation email to user (don't wait for it)
    sendContactConfirmationEmail(email, name).catch(err => 
      console.error('Confirmation email failed:', err)
    );

    console.log('✅ Contact form processed successfully');

    res.json({ 
      message: 'Message sent successfully! We\'ll get back to you soon.',
      success: true 
    });
  } catch (error) {
    console.error('❌ Contact form error:', error);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

module.exports = router;