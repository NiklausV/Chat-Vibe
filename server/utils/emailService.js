const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD 
  }
});

// Send password reset email
const sendPasswordResetEmail = async (email, resetUrl, username) => {
  const mailOptions = {
    from: `"${process.env.APP_NAME || 'Chat App'}" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Password Reset Request',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .container {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 10px;
            padding: 30px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
          .content {
            background: white;
            border-radius: 8px;
            padding: 30px;
            margin-top: 20px;
          }
          .button {
            display: inline-block;
            padding: 12px 30px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-decoration: none;
            border-radius: 5px;
            font-weight: bold;
            margin: 20px 0;
          }
          .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #eee;
            font-size: 12px;
            color: #666;
            text-align: center;
          }
          h1 {
            color: white;
            margin: 0;
          }
          .warning {
            background: #fff3cd;
            border-left: 4px solid #ffc107;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🔐 Password Reset Request</h1>
          <div class="content">
            <p>Hi ${username || 'there'},</p>
            
            <p>We received a request to reset your password. Click the button below to choose a new password:</p>
            
            <div style="text-align: center;">
              <a href="${resetUrl}" class="button">Reset Password</a>
            </div>
            
            <p>Or copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #667eea;">${resetUrl}</p>
            
            <div class="warning">
              <strong>⚠️ Security Notice:</strong>
              <ul style="margin: 10px 0;">
                <li>This link will expire in 1 hour</li>
                <li>If you didn't request this, please ignore this email</li>
                <li>Never share this link with anyone</li>
              </ul>
            </div>
            
            <p>Best regards,<br>The ${process.env.APP_NAME || 'Chat App'} Team</p>
            
            <div class="footer">
              <p>This is an automated email, please do not reply.</p>
              <p>© ${new Date().getFullYear()} ${process.env.APP_NAME || 'Chat App'}. All rights reserved.</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    throw error;
  }
};

// Send welcome email
const sendWelcomeEmail = async (email, username) => {
  const mailOptions = {
    from: `"${process.env.APP_NAME || 'Chat App'}" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Welcome to ${process.env.APP_NAME || 'Chat App'}! 🎉`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .container {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 10px;
            padding: 30px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
          .content {
            background: white;
            border-radius: 8px;
            padding: 30px;
            margin-top: 20px;
          }
          h1 {
            color: white;
            margin: 0;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🎉 Welcome to ${process.env.APP_NAME || 'Chat App'}!</h1>
          <div class="content">
            <p>Hi ${username},</p>
            <p>Thank you for signing up! We're excited to have you on board.</p>
            <p>Start connecting with friends and enjoy seamless conversations.</p>
            <p>Best regards,<br>The Team</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('✅ Welcome email sent to:', email);
  } catch (error) {
    console.error('❌ Welcome email failed:', error);
  }
};

const sendContactFormEmail = async (contactData) => {
  const { name, email, subject, message } = contactData;
  
  const mailOptions = {
    from: `"${process.env.APP_NAME || 'Chat App'}" <${process.env.EMAIL_USER}>`,
    to: process.env.CONTACT_EMAIL || process.env.EMAIL_USER, 
    replyTo: email, 
    subject: `Contact Form: ${subject}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .container {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 10px;
            padding: 30px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
          .content {
            background: white;
            border-radius: 8px;
            padding: 30px;
            margin-top: 20px;
          }
          h1 {
            color: white;
            margin: 0 0 10px 0;
          }
          .subtitle {
            color: rgba(255, 255, 255, 0.9);
            margin: 0;
          }
          .info-row {
            margin: 15px 0;
            padding: 10px;
            background: #f8f9fa;
            border-radius: 5px;
          }
          .label {
            font-weight: bold;
            color: #667eea;
            display: inline-block;
            width: 80px;
          }
          .message-box {
            background: #f8f9fa;
            border-left: 4px solid #667eea;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
          }
          .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #eee;
            font-size: 12px;
            color: #666;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>📧 New Contact Form Submission</h1>
          <p class="subtitle">You have received a new message from your website</p>
          
          <div class="content">
            <div class="info-row">
              <span class="label">From:</span>
              <span>${name}</span>
            </div>
            
            <div class="info-row">
              <span class="label">Email:</span>
              <span>${email}</span>
            </div>
            
            <div class="info-row">
              <span class="label">Subject:</span>
              <span>${subject}</span>
            </div>
            
            <div class="message-box">
              <strong>Message:</strong><br><br>
              ${message.replace(/\n/g, '<br>')}
            </div>
            
            <div class="footer">
              <p>This message was sent from the ${process.env.APP_NAME || 'Chat App'} contact form</p>
              <p>Received on ${new Date().toLocaleString()}</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Contact form email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Contact form email failed:', error);
    throw error;
  }
};

// Also send confirmation email to the person who submitted
const sendContactConfirmationEmail = async (email, name) => {
  const mailOptions = {
    from: `"${process.env.APP_NAME || 'Chat App'}" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'We received your message!',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .container {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 10px;
            padding: 30px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
          .content {
            background: white;
            border-radius: 8px;
            padding: 30px;
            margin-top: 20px;
          }
          h1 {
            color: white;
            margin: 0;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>✅ Message Received!</h1>
          <div class="content">
            <p>Hi ${name},</p>
            <p>Thank you for reaching out to us! We've received your message and our team will review it shortly.</p>
            <p>We typically respond within 24 hours during business days. If your inquiry is urgent, please feel free to reach out to us directly at +1 (515) 444-6495</p>
            <p>Best regards,<br>The ${process.env.APP_NAME || 'Chat App'} Team</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('✅ Contact confirmation email sent to:', email);
  } catch (error) {
    console.error('❌ Contact confirmation email failed:', error);
    
  }
};


module.exports = {
  sendPasswordResetEmail,
  sendWelcomeEmail,
  sendContactFormEmail,
  sendContactConfirmationEmail
};
