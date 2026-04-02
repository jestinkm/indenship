# Quick Start Guide

## 1. Install Dependencies
```bash
npm install
```

## 2. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a Firestore Database
5. Get your config from Project Settings

## 3. Setup EmailJS
1. Go to [EmailJS](https://www.emailjs.com)
2. Create a new account or log in
3. Add an email service (Gmail, Outlook, etc.)
4. Create an email template with variables:
   - `{{to_email}}` - recipient email
   - `{{user_name}}` - user's name
   - `{{email_type}}` - type of email (approval, rejection, etc.)
   - `{{login_link}}`, `{{rejection_reason}}`, etc.
5. Get your Service ID, Template ID, and Public Key

## 4. Set Environment Variables
Create a `.env.local` file in the root:

```env
REACT_APP_FIREBASE_API_KEY=your_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_7kl3a9p
REACT_APP_EMAILJS_PUBLIC_KEY=PQnnhKVLFzCLlyDcv
REACT_APP_SUPPORT_EMAIL=support@indenship.com
```

## 5. Start Development Server
```bash
npm start
```

The app will open at http://localhost:3000

## 6. Create First Admin User
1. Sign up with a new account (any role)
2. In Firestore, manually edit the user document:
   - Change `role` to `admin`
   - Change `status` to `approved`

## 7. Test the App
- **Login**: Use admin account to log in
- **Admin Dashboard**: Click "Admin Dashboard" to review pending users
- **Approve/Reject**: Test approving/rejecting new signups
- **Emails**: Check that emails are sent (check Brevo logs)

## Key Routes
- `/login` - Login page
- `/signup` - Signup page
- `/dashboard` - User dashboard
- `/admin/dashboard` - Admin dashboard (admin only)

## Firestore Structure

```
users (collection)
├── email: string
├── name: string
├── role: "student" | "teacher" | "admin"
├── status: "pending" | "approved" | "rejected"
├── uid: string
├── createdAt: timestamp
└── updatedAt: timestamp
```

## Troubleshooting

**"Firebase not configured"**
- Ensure `.env.local` is in root directory
- Restart dev server after adding env vars

**"Can't see admin panel"**
- Login with an approved admin account
- Check user's `role` is "admin" and `status` is "approved" in Firestore

**"Emails not sending"**
- Verify EmailJS credentials in `.env.local`
- Check template ID matches in EmailJS dashboard
- Ensure email service is connected in EmailJS
- Check email template has correct variable names

## Next Steps
- Customize email templates in Brevo
- Add additional user fields to Firestore schema
- Implement password reset functionality
- Add user profile editing
- Deploy to production with Firebase Hosting

For detailed setup, see [SETUP.md](./SETUP.md)
