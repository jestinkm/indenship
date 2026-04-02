# IndeNship - Multi-Role Authentication Platform

A full-stack React application with role-based user authentication, admin approval workflow, and email notifications.

## Features

- **Multi-Role Authentication**: Students and Teachers sign up with role selection
- **Admin Approval System**: Admins review and approve/reject new registrations
- **Email Notifications**: Automated emails via EmailJS for approvals and rejections
- **Protected Routes**: Role-based access control on sensitive pages
- **Firebase Integration**: Secure authentication and Firestore database
- **Responsive UI**: Modern design with Tailwind CSS and Framer Motion animations

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create .env.local with Firebase and EmailJS keys
# See QUICKSTART.md for detailed instructions

# 3. Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get running in 5 minutes
- **[SETUP.md](./SETUP.md)** - Detailed setup guide
- **[DOCUMENTATION.md](./DOCUMENTATION.md)** - Complete docs index
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Technical overview
- **[FIRESTORE_SCHEMA.md](./FIRESTORE_SCHEMA.md)** - Database schema

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React 19, React Router v7 |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Authentication | Firebase Auth |
| Database | Firestore |
| Email Service | EmailJS |
| HTTP Client | Axios |

## Project Structure

```
src/
├── config/          # Firebase configuration
├── context/         # Auth state management
├── services/        # Database & email services
├── hooks/           # Custom React hooks
├── components/      # Reusable components
├── pages/           # Full page components
├── utils/           # Utilities & validation
└── App.js          # Main app with routing
```

## Available Scripts

### Development

```bash
npm start
```

Runs the app in development mode with hot reload.

### Production Build

```bash
npm run build
```

Builds the app for production in the `build` folder.

### Testing

```bash
npm test
```

Launches the test runner in interactive watch mode.

## Environment Variables

Create a `.env.local` file in the root directory:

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

See [.env.example](./.env.example) for reference.

## Key Routes

| Route | Purpose | Access |
|-------|---------|--------|
| `/login` | User login | Public |
| `/signup` | User registration | Public |
| `/dashboard` | User dashboard | Authenticated |
| `/admin/dashboard` | Admin panel | Admin only |
| `/` | Home (redirects to login) | All |

## User Roles

- **Student**: Can view dashboard, learning materials, assignments
- **Teacher**: Can view dashboard, create assignments, grade submissions
- **Admin**: Can approve/reject user registrations, manage system

## Workflow

### User Sign Up Flow
1. User registers with email, password, and role
2. Firebase creates auth account
3. User document created in Firestore with `status: "pending"`
4. User sees pending status on dashboard
5. Admin reviews registration
6. Admin approves or rejects
7. Email notification sent to user

### Admin Approval Process
1. Admin logs in with admin account
2. Navigates to Admin Dashboard
3. Views pending user registrations
4. Approves or rejects each user
5. Automated email sent to user
6. User can now log in (if approved)

## Getting Help

### Documentation
- See [DOCUMENTATION.md](./DOCUMENTATION.md) for complete guide
- See [SETUP.md](./SETUP.md) for troubleshooting

### Firebase Setup
- Visit [Firebase Console](https://console.firebase.google.com)
- Read [Firebase Documentation](https://firebase.google.com/docs)

### EmailJS Integration
- Visit [EmailJS Dashboard](https://dashboard.emailjs.com)
- Read [EmailJS Documentation](https://www.emailjs.com/docs/)

## Troubleshooting

### "Firebase configuration is missing"
- Ensure `.env.local` file exists in root
- Check all `REACT_APP_FIREBASE_*` variables are set
- Restart dev server after adding variables

### "Cannot send emails"
- Verify EmailJS credentials in `.env.local`
- Check email service is connected in EmailJS dashboard
- Ensure template ID and variable names match
- Verify public key is correct

### "Admin dashboard is empty"
- Ensure logged in user has `role: "admin"`
- Check user `status` is `"approved"` in Firestore
- Verify Firestore `users` collection exists

## Deployment

### Firebase Hosting
```bash
npm run build
firebase deploy
```

### Vercel
```bash
npm run build
vercel deploy
```

See [SETUP.md](./SETUP.md) for detailed deployment instructions.

## License

Private project owned by IndeNship.

## Support

For issues or questions, contact support@indenship.com or create an issue in the repository.

---

**Status**: Production Ready  
**Version**: 1.0  
**Last Updated**: 2024
