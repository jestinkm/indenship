# IndeNship - Complete Setup Checklist

## Phase 1: Local Development Setup

### Prerequisites
- [ ] Node.js (v14+) installed
- [ ] npm or yarn installed
- [ ] Git installed

### Installation
- [ ] Run `npm install` to install all dependencies
- [ ] Verify `.env.local` exists with all credentials
- [ ] Check Firebase config loads without errors

### Firebase Setup
- [ ] Go to [Firebase Console](https://console.firebase.google.com)
- [ ] Select project: **signup-45375**
- [ ] Enable Email/Password authentication in Auth methods
- [ ] Create Firestore database in production mode
- [ ] Update Firestore security rules (see FIREBASE_READY.md)
- [ ] Create `users` collection in Firestore

### EmailJS Setup
- [ ] Go to [EmailJS Dashboard](https://dashboard.emailjs.com)
- [ ] Create or select email service (Gmail, Outlook, etc.)
- [ ] Create email template with required variables:
  - `{{to_email}}`
  - `{{user_name}}`
  - `{{email_type}}`
  - `{{login_link}}`
  - `{{rejection_reason}}`
- [ ] Note down Service ID, Template ID, and Public Key
- [ ] Update these in `.env.local`

---

## Phase 2: Local Testing

### Start Development Server
- [ ] Run `npm start`
- [ ] App opens at `http://localhost:3000`
- [ ] No console errors about missing Firebase/EmailJS

### Test Authentication Flow
- [ ] Navigate to `/signup`
- [ ] Try signing up as a Student
  - [ ] Fill in name, email, password, role
  - [ ] Click signup
  - [ ] User account created in Firebase Auth
  - [ ] User document created in Firestore with status="pending"
  
### Test Admin Dashboard
- [ ] Navigate to `/login`
- [ ] Create an admin account manually in Firebase
- [ ] Update that user's role to "admin" and status to "approved" in Firestore
- [ ] Login with admin account
- [ ] Navigate to `/admin/dashboard`
- [ ] See pending users list
- [ ] Click "Approve" on a user
  - [ ] Check user status updates to "approved" in Firestore
  - [ ] Email should be sent (check EmailJS dashboard logs)

### Test User Login
- [ ] Login with the approved user account
- [ ] Should redirect to `/dashboard`
- [ ] Display user information correctly

### Test Role-Based Access
- [ ] Try accessing `/admin/dashboard` as non-admin user
- [ ] Should redirect to `/dashboard`
- [ ] Try accessing protected routes without login
- [ ] Should redirect to `/login`

---

## Phase 3: Production Preparation

### Deployment Setup
- [ ] Choose hosting platform (Vercel, Firebase Hosting, Netlify, etc.)
- [ ] Create account on chosen platform
- [ ] Connect GitHub repository (if using GitHub)
- [ ] Set up environment variables on hosting platform
- [ ] Add all `.env.local` variables to hosting dashboard

### Build & Test
- [ ] Run `npm run build` locally
- [ ] Verify build completes without errors
- [ ] Check generated `build/` folder size is reasonable

### Pre-Deployment Security Check
- [ ] Review Firestore security rules are restrictive
- [ ] Verify admin-only operations are protected
- [ ] Check no API keys are hardcoded in files
- [ ] All sensitive data in environment variables only

### Deploy to Production
- [ ] Push code to GitHub/main branch
- [ ] Hosting platform auto-deploys
- [ ] Visit production URL
- [ ] Test signup → approval → login flow in production
- [ ] Verify emails send in production

---

## Phase 4: Post-Deployment

### Monitoring
- [ ] Set up error tracking (Sentry, LogRocket, etc.)
- [ ] Monitor Firebase usage and costs
- [ ] Monitor EmailJS email quota

### Admin Setup
- [ ] Create admin user account
- [ ] Set admin role and approve status in Firestore
- [ ] Test admin dashboard in production
- [ ] Save admin credentials securely

### User Communications
- [ ] Create welcome email template for new users
- [ ] Set up support email account (support@indenship.com)
- [ ] Write user onboarding guide
- [ ] Create help documentation

---

## Quick Reference: Environment Variables

```env
# Firebase
REACT_APP_FIREBASE_API_KEY=AIzaSyBUlpG5R1qy_6Xih130Oy4DuKQRuLzbtCk
REACT_APP_FIREBASE_AUTH_DOMAIN=signup-45375.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=signup-45375
REACT_APP_FIREBASE_STORAGE_BUCKET=signup-45375.firebasestorage.app
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=310720004569
REACT_APP_FIREBASE_APP_ID=1:310720004569:web:993a4b4e6a1b2e306d19c8

# EmailJS
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_7kl3a9p
REACT_APP_EMAILJS_PUBLIC_KEY=PQnnhKVLFzCLlyDcv

# Support
REACT_APP_SUPPORT_EMAIL=support@indenship.com
```

---

## Project File Structure

```
indenship/
├── public/                  # Static assets
├── src/
│   ├── config/
│   │   └── firebase.js      # Firebase initialization
│   ├── context/
│   │   └── AuthContext.js   # Auth state management
│   ├── services/
│   │   ├── firebaseService.js
│   │   └── brevoService.js  # EmailJS integration
│   ├── hooks/
│   │   └── useUserData.js
│   ├── components/
│   │   ├── ProtectedRoute.js
│   │   ├── Navigation.js
│   │   └── ErrorBoundary.js
│   ├── pages/
│   │   ├── LoginPage.js
│   │   ├── SignupPage.js
│   │   ├── DashboardPage.js
│   │   └── AdminDashboard.js
│   ├── utils/
│   │   └── validation.js
│   ├── App.js
│   └── index.css
├── .env.local              # Environment variables
├── .env.example            # Template for env vars
├── package.json
└── tailwind.config.js
```

---

## Support & Help

### Common Issues

**"Firebase not initialized"**
- Verify `.env.local` has all Firebase variables
- Restart dev server after updating .env

**"Cannot send emails"**
- Check EmailJS Service ID and Template ID are correct
- Verify email service is connected in EmailJS
- Test email in EmailJS dashboard

**"Permission denied" in Firestore**
- Update Firestore security rules
- Ensure user is authenticated
- Check admin operations have proper role checking

### Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [EmailJS Documentation](https://www.emailjs.com/docs/)
- [React Router Documentation](https://reactrouter.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)

### Contact

For issues or questions:
- Create an issue in your GitHub repository
- Contact: support@indenship.com
- Check existing documentation in project root

---

## Next Steps

1. **Read [FIREBASE_READY.md](./FIREBASE_READY.md)** - Firebase-specific setup
2. **Read [START_HERE.md](./START_HERE.md)** - Quick overview
3. **Run `npm install`**
4. **Run `npm start`**
5. **Test the signup → approval → login flow**

Good luck! You're ready to build! 🚀
