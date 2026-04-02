# Environment Variables Setup Guide

## Quick Setup

Create a `.env.local` file in the project root with these exact credentials:

```env
# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_firebase_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_firebase_app_id

# EmailJS Configuration
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_7kl3a9p
REACT_APP_EMAILJS_PUBLIC_KEY=PQnnhKVLFzCLlyDcv

# Support Email
REACT_APP_SUPPORT_EMAIL=support@indenship.com
```

## Detailed Setup Instructions

### 1. Firebase Credentials

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create or select your project
3. Click Project Settings (gear icon)
4. Go to "Your apps" section
5. Click the web app (looks like `</>`)
6. Copy these values:

```
REACT_APP_FIREBASE_API_KEY          → apiKey
REACT_APP_FIREBASE_AUTH_DOMAIN      → authDomain
REACT_APP_FIREBASE_PROJECT_ID       → projectId
REACT_APP_FIREBASE_STORAGE_BUCKET   → storageBucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID → messagingSenderId
REACT_APP_FIREBASE_APP_ID           → appId
```

### 2. EmailJS Credentials

1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com)
2. Create account if you haven't already
3. For **Service ID**:
   - Go to "Email Services"
   - Click your email service
   - Copy the Service ID from the top right

4. For **Template ID**:
   - Go to "Email Templates"
   - Create a new template or select existing
   - Copy the Template ID

5. For **Public Key**:
   - Go to "Account" settings
   - Scroll to "API Keys"
   - Copy the Public Key

### 3. Support Email

Set this to your support email address. Used in rejection emails:
```
REACT_APP_SUPPORT_EMAIL=support@indenship.com
```

## Verification Checklist

Before starting the app, verify:

```bash
# 1. Check .env.local exists
ls -la .env.local

# 2. Check all Firebase variables are set
grep REACT_APP_FIREBASE .env.local

# 3. Check all EmailJS variables are set
grep REACT_APP_EMAILJS .env.local

# 4. Verify no placeholder values remain
grep "your_" .env.local  # Should return nothing
```

## Variable Descriptions

### Firebase Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `REACT_APP_FIREBASE_API_KEY` | Firebase project API key | `AIzaSyC...` |
| `REACT_APP_FIREBASE_AUTH_DOMAIN` | Firebase auth domain | `my-project.firebaseapp.com` |
| `REACT_APP_FIREBASE_PROJECT_ID` | Firebase project ID | `my-project-123456` |
| `REACT_APP_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket | `my-project.appspot.com` |
| `REACT_APP_FIREBASE_MESSAGING_SENDER_ID` | Firebase sender ID | `123456789` |
| `REACT_APP_FIREBASE_APP_ID` | Firebase app ID | `1:123456789:web:abc...` |

### EmailJS Variables

| Variable | Description | Value |
|----------|-------------|-------|
| `REACT_APP_EMAILJS_SERVICE_ID` | EmailJS service | `service_xxxxxx` |
| `REACT_APP_EMAILJS_TEMPLATE_ID` | EmailJS template | `template_7kl3a9p` |
| `REACT_APP_EMAILJS_PUBLIC_KEY` | EmailJS public key | `PQnnhKVLFzCLlyDcv` |

## Starting the Application

After setting up `.env.local`:

```bash
# 1. Install dependencies
npm install

# 2. Restart dev server to load new variables
npm start
```

The app should open at http://localhost:3000

## Troubleshooting

### "Firebase configuration is missing"
- [ ] Check `.env.local` exists in project root
- [ ] Verify all `REACT_APP_FIREBASE_*` variables are set
- [ ] No placeholder values like `your_firebase_api_key`
- [ ] Restart dev server after changes

### "Cannot send emails / EmailJS error"
- [ ] Verify `REACT_APP_EMAILJS_PUBLIC_KEY` is correct
- [ ] Check service ID matches your EmailJS service
- [ ] Ensure template exists in EmailJS dashboard
- [ ] Verify template has correct variable names
- [ ] Check EmailJS account is active

### Variables not loading
- [ ] File must be `.env.local` (not `.env`)
- [ ] File must be in project root directory
- [ ] Format: `KEY=value` (no spaces around `=`)
- [ ] Restart dev server after editing

### "Cannot find module 'emailjs'"
- [ ] Run `npm install @emailjs/browser`
- [ ] Verify in `package.json`: `"@emailjs/browser": "^4.0.0"`
- [ ] Restart dev server

## Security Notes

- **Never commit `.env.local`** to version control
- `.env.local` is in `.gitignore` by default
- Use `.env.example` as template for other developers
- Keep credentials private and secure
- Rotate keys periodically for security

## Getting Help

- Firebase Setup: [Firebase Docs](https://firebase.google.com/docs)
- EmailJS Setup: [EmailJS Docs](https://www.emailjs.com/docs/)
- Project Issues: See [QUICKSTART.md](./QUICKSTART.md)
- For more details: See [SETUP.md](./SETUP.md)
