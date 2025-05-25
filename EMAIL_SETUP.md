# Email Setup Guide

## Overview

Your portfolio now has a fully functional contact form that sends emails to `muhamed.musa1994@gmail.com` with beautiful HTML templates and auto-replies.

## 🚀 Features Implemented

✅ **Professional Email Templates** - Beautiful HTML emails  
✅ **Auto-Reply System** - Sends confirmation to sender  
✅ **Form Validation** - Client & server-side validation  
✅ **Loading States** - Spinner and disabled states  
✅ **Success/Error Messages** - User feedback  
✅ **Responsive Design** - Works on all devices  
✅ **Security** - Input sanitization and validation

## 📧 Gmail Setup Instructions

### 1. Enable 2-Factor Authentication

1. Go to your Google Account settings
2. Navigate to **Security**
3. Enable **2-Step Verification**

### 2. Generate App Password

1. In **Security** settings, go to **2-Step Verification**
2. Scroll down to **App passwords**
3. Select **Mail** as the app
4. Copy the 16-character password (keep this safe!)

### 3. Create Environment Variables

Create a `.env.local` file in your project root with:

```bash
# Gmail Configuration for Contact Form
GMAIL_USER=muhamed.musa1994@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password

# Next.js Environment
NODE_ENV=development
```

**Important:** Replace `your-16-character-app-password` with the actual app password from step 2.

## 🔧 What's Been Implemented

### API Route: `/api/send-email`

- **Location:** `src/app/api/send-email/route.js`
- **Method:** POST
- **Validation:** Email format, required fields
- **Security:** Input sanitization, environment variables

### Contact Form Updates

- **Location:** `src/app/components/Contact.js`
- **Features:** Loading states, success/error messages, form reset
- **UX:** Disabled states during submission, visual feedback

### Tech Background Mobile Layout

- **Location:** `src/app/components/TechBackground.js`
- **Features:** Mobile-responsive tech icon layout
- **Layout:** Two-column arrangement on mobile (5% and 70% positions)

## 📱 Mobile Responsiveness

The tech icons now have a clean mobile layout:

- **Desktop/Tablet:** Original scattered layout
- **Mobile:** Two neat columns (left: 10%, 30%, 50% | right: 65%, 80%)

## 🛠 Dependencies Added

```json
{
  "dependencies": {
    "nodemailer": "^6.9.8"
  },
  "devDependencies": {
    "@types/nodemailer": "^6.4.14"
  }
}
```

## 🚀 Deployment Ready

- Works with Vercel, Netlify, and other platforms
- Environment variables configured
- Production-ready error handling

## 📞 Testing the Contact Form

1. Fill out the contact form on your portfolio
2. You should receive:
   - Email notification at `muhamed.musa1994@gmail.com`
   - Auto-reply sent to the form submitter
3. Check success/error messages in the UI

## 🔒 Security Features

- Server-side validation
- Email format verification
- Required field checks
- Environment variable protection
- Input sanitization

## 🎨 Email Templates

Both emails use professional HTML templates with:

- Your brand colors (cyan/purple gradient)
- Responsive design
- Contact information
- Social media links
- Professional signatures

## 📝 Next Steps

1. Create `.env.local` file with your Gmail credentials
2. Test the contact form locally
3. Deploy to production
4. Update environment variables on your hosting platform

Your portfolio contact form is now fully functional and ready for production! 🎉
