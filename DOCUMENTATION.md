# IndeNship Documentation

## Quick Navigation

### Getting Started
1. **[Quick Start Guide](./QUICKSTART.md)** - Get up and running in 5 minutes
2. **[Setup Instructions](./SETUP.md)** - Detailed configuration guide
3. **[Implementation Summary](./IMPLEMENTATION_SUMMARY.md)** - Overview of what was built

### Technical Reference
4. **[Firestore Schema](./FIRESTORE_SCHEMA.md)** - Database structure and queries
5. **[This File](./DOCUMENTATION.md)** - Documentation index

---

## Document Descriptions

### QUICKSTART.md
Fast track to getting the app running. Includes:
- Dependency installation
- Firebase setup steps
- Brevo configuration
- Environment variables
- Running the dev server
- Creating first admin user
- Testing the app

**Best for**: Developers who want to start immediately

### SETUP.md
Comprehensive setup guide with detailed explanations. Includes:
- Project overview and features
- Technology stack
- Folder structure
- Complete setup instructions (6 steps)
- Firebase and Firestore configuration
- Brevo email integration
- Usage instructions for different user types
- Troubleshooting section
- Future enhancements

**Best for**: First-time setup, understanding the system

### IMPLEMENTATION_SUMMARY.md
Technical deep dive into the implementation. Includes:
- Architecture overview
- Folder structure details
- Feature descriptions
- Technology stack breakdown
- Data flow diagrams
- Security considerations
- Configuration points
- Performance optimizations
- Error handling strategy
- Testing scenarios
- Files created/modified

**Best for**: Developers understanding the codebase

### FIRESTORE_SCHEMA.md
Database structure and best practices. Includes:
- Collection structure
- Field definitions
- Document examples
- Security rules (basic and production)
- Data relationships
- Indexing strategy
- API query examples
- Data validation
- Backup strategy
- Performance optimization
- Migration guide
- Monitoring metrics
- Troubleshooting

**Best for**: Database configuration and queries

---

## Project Structure

```
indenship/
├── public/                  # Static assets
├── src/
│   ├── config/             # Firebase & Brevo configs
│   ├── context/            # AuthContext
│   ├── services/           # Firebase & Brevo services
│   ├── hooks/              # Custom hooks
│   ├── components/         # Reusable components
│   ├── pages/              # Page components
│   ├── utils/              # Utilities
│   ├── App.js              # Main app
│   └── index.css           # Global styles
├── .env.example            # Environment variables template
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
├── QUICKSTART.md           # Quick start guide
├── SETUP.md                # Detailed setup
├── IMPLEMENTATION_SUMMARY.md # Implementation details
├── FIRESTORE_SCHEMA.md     # Database schema
└── DOCUMENTATION.md        # This file
```

---

## Key Features at a Glance

### Authentication
- Email/password registration
- Role-based signup (Student/Teacher)
- Firebase authentication
- Session persistence

### Admin System
- User approval dashboard
- Approve/reject registrations
- Real-time statistics
- User status filtering

### Email Integration
- Brevo (Sendinblue) integration
- Automated email notifications
- Verification emails
- Approval/rejection emails

### UI/UX
- Responsive design (Tailwind CSS)
- Smooth animations (Framer Motion)
- Error boundaries
- Loading states

---

## Setup Checklist

### Phase 1: Local Setup
- [ ] Clone repository
- [ ] Run `npm install`
- [ ] Create Firebase project
- [ ] Create Brevo account
- [ ] Create `.env.local` file with keys

### Phase 2: Configuration
- [ ] Setup Firebase Authentication
- [ ] Create Firestore database
- [ ] Configure Brevo email templates
- [ ] Create admin user manually

### Phase 3: Testing
- [ ] Sign up as student/teacher
- [ ] Verify pending status shown
- [ ] Approve user from admin dashboard
- [ ] Verify email was sent
- [ ] Login with new user

### Phase 4: Deployment
- [ ] Run `npm run build`
- [ ] Test production build
- [ ] Deploy to Firebase Hosting or Vercel
- [ ] Setup custom domain (optional)
- [ ] Configure production email templates

---

## Common Tasks

### Create a New Admin User

1. Sign up normally on the app
2. In Firestore Console:
   - Navigate to `users` collection
   - Find your user document
   - Edit and change:
     - `role`: `admin`
     - `status`: `approved`
3. Logout and login again

### Reset User Status

1. Go to Firestore Console
2. Find user in `users` collection
3. Update `status` field to:
   - `pending`: Show approval required
   - `approved`: Full access granted
   - `rejected`: Block access

### Test Email Integration

1. In Admin Dashboard
2. Approve a pending user
3. Check Brevo dashboard:
   - Emails → Logs tab
   - Should show email in sent list
4. Check user's email inbox

### Add Custom Email Template

1. Go to Brevo Dashboard
2. Templates → Create template
3. Design your email
4. Note the template ID (e.g., 5)
5. Update `brevoService.js` template ID
6. Test by triggering the email action

---

## API Reference

### AuthContext Methods

```javascript
const { currentUser, login, signup, logout, error } = useAuth();

// Create new account
await signup(email, password);

// Login
await login(email, password);

// Logout
await logout();
```

### Firebase Service

```javascript
// Create user document
await createUserDocument(uid, userData);

// Get user by UID
const user = await getUserByUid(uid);

// Get all users
const users = await getAllUsers();

// Update approval status
await updateUserStatus(docId, 'approved');
```

### Brevo Service

```javascript
// Send approval email
await sendApprovalEmail(email, userName);

// Send rejection email
await sendRejectionEmail(email, userName, reason);

// Send verification email
await sendVerificationEmail(email, userName, role);

// Send admin notification
await sendAdminNotification(adminEmail, signupDetails);
```

---

## Environment Variables

| Variable | Purpose | Example |
|----------|---------|---------|
| `REACT_APP_FIREBASE_API_KEY` | Firebase API key | `AIzaSy...` |
| `REACT_APP_FIREBASE_AUTH_DOMAIN` | Firebase auth domain | `project.firebaseapp.com` |
| `REACT_APP_FIREBASE_PROJECT_ID` | Firebase project ID | `project-id` |
| `REACT_APP_FIREBASE_STORAGE_BUCKET` | Firebase storage | `project.appspot.com` |
| `REACT_APP_FIREBASE_MESSAGING_SENDER_ID` | Firebase sender ID | `123456789` |
| `REACT_APP_FIREBASE_APP_ID` | Firebase app ID | `1:123:web:abc...` |
| `REACT_APP_BREVO_API_KEY` | Brevo API key | `xkeysib-...` |
| `REACT_APP_SUPPORT_EMAIL` | Support email | `support@example.com` |

---

## Troubleshooting Guide

### Firebase Issues

**Problem**: "Firebase configuration is missing"
- **Solution**: Check `.env.local` has all FIREBASE_* variables
- **Verify**: Restart dev server after adding variables

**Problem**: "No users appearing in admin dashboard"
- **Solution**: Check Firestore database exists and is in us-central1
- **Verify**: Collection name is exactly `users` (lowercase)

### Brevo Issues

**Problem**: "Emails not sending"
- **Solution**: Verify Brevo API key is correct
- **Verify**: Check email templates exist with correct IDs
- **Check**: Brevo account is active and not expired

**Problem**: "CORS error when sending email"
- **Solution**: Email sending is server-side, should not have CORS
- **Check**: Verify API endpoint and key in `brevoService.js`

### Authentication Issues

**Problem**: "Cannot login after signup"
- **Solution**: Ensure user document was created in Firestore
- **Check**: User status is not 'rejected'

**Problem**: "Admin dashboard shows nothing"
- **Solution**: Ensure logged in user has `role: 'admin'`
- **Check**: User status is `'approved'`

---

## Performance Tips

### Optimization Strategies

1. **Firestore**
   - Add indexes for frequently queried fields
   - Use pagination for large user lists
   - Avoid N+1 queries

2. **Frontend**
   - Use React.lazy() for code splitting
   - Memoize expensive components
   - Debounce search inputs

3. **Firebase**
   - Enable offline persistence
   - Use Firestore local caching
   - Monitor quota usage

### Monitoring

- View metrics in Firebase Console
- Check Brevo logs for email delivery
- Monitor Firestore usage and costs
- Set up Firebase alerts for quota warnings

---

## Deployment

### Firebase Hosting

```bash
npm run build
firebase login
firebase init hosting
firebase deploy
```

### Vercel

```bash
npm run build
vercel deploy
```

### Environment Setup

1. Add environment variables to deployment platform
2. Configure Firebase security rules
3. Test all features before going live
4. Monitor performance and errors

---

## Support & Resources

### Official Documentation
- [Firebase Docs](https://firebase.google.com/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Brevo API Docs](https://developers.brevo.com)

### Community
- [Firebase Community](https://firebase.google.com/community)
- [React Community](https://react.dev/community)
- Stack Overflow - tag questions with `firebase`, `react`

### Support Email
- support@indenship.com

---

## Version History

- **v1.0** (Current)
  - Multi-role authentication
  - Admin approval system
  - Email integration
  - Role-based access control

---

## Next Steps

After setup:
1. Customize branding/colors
2. Add more email templates
3. Implement password reset
4. Add user profile editing
5. Setup production monitoring
6. Configure custom domain
7. Add two-factor authentication

---

## License

Private project owned by IndeNship.

---

**Last Updated**: 2024
**Status**: Production Ready
