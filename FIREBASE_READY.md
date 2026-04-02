# Firebase Configuration - Ready to Go!

## ✅ Your Firebase Project Connected

Your Firebase project **signup-45375** is now connected to IndeNship!

### Configured Credentials

```
Project ID:     signup-45375
Auth Domain:    signup-45375.firebaseapp.com
API Key:        AIzaSyBUlpG5R1qy_6Xih130Oy4DuKQRuLzbtCk
Storage Bucket: signup-45375.firebasestorage.app
Sender ID:      310720004569
App ID:         1:310720004569:web:993a4b4e6a1b2e306d19c8
Database URL:   https://signup-45375-default-rtdb.firebaseio.com
```

All credentials are now stored in `.env.local` and will be loaded automatically when the app starts.

---

## 🚀 Next Steps

### 1. **Install Dependencies**
```bash
npm install
```

This will install all required packages including:
- Firebase SDKs
- EmailJS for email notifications
- Tailwind CSS for styling
- React Router for navigation
- Framer Motion for animations

### 2. **Set Up Firebase Security Rules**

Go to [Firebase Console](https://console.firebase.google.com) → Your Project → Firestore Database

Add these security rules to protect user data:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - only admins can read all, users can read their own
    match /users/{userId} {
      allow read: if request.auth.uid == userId || get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
      allow create: if request.auth.uid == userId;
      allow update: if request.auth.uid == userId || get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
      allow delete: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Admin-only operations
    match /adminLogs/{document=**} {
      allow read, write: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

### 3. **Verify Firestore Collections**

Create these collections in Firestore (they'll auto-populate):

**Collections Needed:**
- `users` - Stores user profiles and roles
- `pendingApprovals` - Tracks pending user approvals

**User Document Structure:**
```json
{
  "uid": "user_unique_id",
  "email": "user@example.com",
  "name": "User Name",
  "role": "student",  // or "teacher" or "admin"
  "status": "pending", // or "approved" or "rejected"
  "createdAt": "2024-01-01T12:00:00Z",
  "updatedAt": "2024-01-01T12:00:00Z"
}
```

### 4. **Configure Email Template (Critical!)**

Go to [EmailJS Dashboard](https://dashboard.emailjs.com)

Create ONE template with these variables and use conditional logic for different email types:

**Template Variables:**
- `{{to_email}}` - Recipient email
- `{{user_name}}` - User's full name
- `{{email_type}}` - approval, rejection, verification, admin_notification
- `{{login_link}}` - Link to login
- `{{rejection_reason}}` - Reason for rejection
- `{{user_role}}` - student, teacher, or admin

**Example Template Content:**
```html
<h1>Hello {{user_name}}</h1>

{{#if email_type == 'approval'}}
  <p>Congratulations! Your account has been approved.</p>
  <p><a href="{{login_link}}">Login here</a></p>
{{/if}}

{{#if email_type == 'rejection'}}
  <p>Unfortunately, your account request was not approved.</p>
  <p>Reason: {{rejection_reason}}</p>
  <p>Please contact us at: support@indenship.com</p>
{{/if}}

Best regards,
IndeNship Team
```

### 5. **Start Development Server**

```bash
npm start
```

The app will open at `http://localhost:3000`

---

## 📋 Firebase Setup Checklist

- [ ] `.env.local` created with Firebase credentials
- [ ] `npm install` completed successfully
- [ ] Firestore security rules updated
- [ ] `users` collection created in Firestore
- [ ] EmailJS template created with required variables
- [ ] EmailJS credentials in `.env.local`
- [ ] Dev server running with `npm start`

---

## 🔍 Firebase Features Used

### Authentication (`src/services/firebaseService.js`)
- Firebase Auth for email/password registration and login
- User account creation and management
- Auth state persistence

### Database (`src/services/firebaseService.js`)
- Firestore for storing user profiles
- Real-time user status updates
- Admin approval workflow data

### Security
- Row-level security rules
- Auth-required database access
- Admin-only operations protected

---

## 🐛 Troubleshooting

### "Firebase configuration is missing"
- Verify `.env.local` exists in root directory
- Check all `REACT_APP_FIREBASE_*` variables are present
- Restart dev server: `npm start`

### "Cannot read properties of undefined (reading 'auth')"
- Firebase app may not be initialized
- Check browser console for specific error
- Verify `src/config/firebase.js` is properly configured

### "Permission denied" errors
- Check Firestore security rules are updated
- Verify user is authenticated
- For admin operations, ensure user role is 'admin'

### Email not sending after approval
- Verify EmailJS Service ID and Template ID
- Check email template exists in EmailJS dashboard
- Test EmailJS connection in dashboard
- Review browser console for error messages

---

## 📚 Documentation

- **[START_HERE.md](./START_HERE.md)** - Quick overview
- **[QUICKSTART.md](./QUICKSTART.md)** - 5-minute setup
- **[ENV_SETUP_GUIDE.md](./ENV_SETUP_GUIDE.md)** - Environment variables
- **[EMAILJS_INTEGRATION.md](./EMAILJS_INTEGRATION.md)** - Email configuration
- **[README.md](./README.md)** - Full project documentation

---

## 🔗 Useful Links

- [Firebase Console](https://console.firebase.google.com)
- [EmailJS Dashboard](https://dashboard.emailjs.com)
- [Firebase Documentation](https://firebase.google.com/docs)
- [EmailJS Documentation](https://www.emailjs.com/docs/)
- [React Router Documentation](https://reactrouter.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)

---

**Status:** Firebase configured and ready for development! ✅

Run `npm start` when you're ready to begin.
