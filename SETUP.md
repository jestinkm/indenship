# IndeNship - Multi-Role Authentication App

A comprehensive full-stack application with role-based authentication, admin approval system, and email notifications.

## Features

- **Multi-Role Authentication**: Students and Teachers can sign up with role selection
- **Admin Approval System**: Admins review and approve/reject new user registrations
- **Email Notifications**: Integration with Brevo for sending approval/rejection emails
- **Role-Based Access Control**: Protected routes with role-specific access
- **Responsive Design**: Built with Tailwind CSS for a modern, mobile-first UI
- **Smooth Animations**: Framer Motion for polished user experience

## Tech Stack

- **Frontend**: React 19, React Router v7, Framer Motion
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Authentication & Firestore)
- **Email Service**: EmailJS
- **HTTP Client**: Axios

## Project Structure

```
src/
├── config/          # Firebase configuration
├── context/         # AuthContext for state management
├── services/        # Firebase and EmailJS service functions
├── hooks/           # Custom React hooks (useUserData)
├── components/      # Reusable components (ProtectedRoute, Navigation)
├── pages/           # Page components (Login, Signup, Dashboard, Admin)
├── App.js          # Main app with routing
└── index.css       # Global styles with Tailwind
```

## Setup Instructions

### 1. Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Firebase project
- EmailJS account with email service configured

### 2. Installation

```bash
# Clone the repository
git clone https://github.com/jestinkm/indenship.git
cd indenship

# Install dependencies
npm install
```

### 3. Firebase Setup

1. Create a Firebase project at https://firebase.google.com
2. Enable Authentication (Email/Password)
3. Create a Firestore database
4. Get your Firebase configuration from Project Settings
5. Create a `.env.local` file in the root directory:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

### 4. EmailJS Setup

1. Create an account at https://www.emailjs.com
2. Add an email service (Gmail, Outlook, SendGrid, etc.)
3. Verify your email service connection
4. Create an email template with the following variables:
   - `{{to_email}}` - recipient email address
   - `{{user_name}}` - user's full name
   - `{{email_type}}` - type: "approval", "rejection", "verification", "admin_notification"
   - `{{login_link}}` - link to login page
   - `{{rejection_reason}}` - reason for rejection
   - `{{user_role}}` - user's role (student, teacher)
5. Get your Service ID, Template ID, and Public Key from EmailJS dashboard
6. Add to `.env.local`:

```env
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_7kl3a9p
REACT_APP_EMAILJS_PUBLIC_KEY=PQnnhKVLFzCLlyDcv
REACT_APP_SUPPORT_EMAIL=support@indenship.com
```

### 5. Firestore Database Setup

Create the following collection structure in Firestore:

**Collection: `users`**
```
{
  uid: string (user's Firebase UID)
  name: string
  email: string
  role: string (student, teacher, admin)
  status: string (pending, approved, rejected)
  createdAt: timestamp
  updatedAt: timestamp
}
```

### 6. Run the Application

```bash
npm start
```

The app will open at http://localhost:3000

## Usage

### For Students/Teachers

1. Click "Sign up" on the login page
2. Enter your details and select your role
3. Wait for admin approval
4. Once approved, you can log in to your dashboard

### For Admins

1. Log in with admin credentials
2. Go to Admin Dashboard
3. Review pending user requests
4. Approve or reject users
5. Automated emails are sent to users based on the action

## Key Components

### AuthContext
- Manages authentication state
- Provides login, signup, and logout functions
- Monitors Firebase auth state changes

### ProtectedRoute
- Wraps routes that require authentication
- Checks user role for role-specific routes
- Redirects to login if not authenticated

### FirebaseService
- Functions for user document creation and retrieval
- User approval/rejection functionality
- Firestore database interactions

### BrevoService
- Email sending functionality
- Supports verification, approval, and rejection emails
- Admin notification emails

## Environment Variables

| Variable | Description |
|----------|-------------|
| REACT_APP_FIREBASE_API_KEY | Firebase API key |
| REACT_APP_FIREBASE_AUTH_DOMAIN | Firebase auth domain |
| REACT_APP_FIREBASE_PROJECT_ID | Firebase project ID |
| REACT_APP_FIREBASE_STORAGE_BUCKET | Firebase storage bucket |
| REACT_APP_FIREBASE_MESSAGING_SENDER_ID | Firebase messaging sender ID |
| REACT_APP_FIREBASE_APP_ID | Firebase app ID |
| REACT_APP_BREVO_API_KEY | Brevo API key for email sending |
| REACT_APP_SUPPORT_EMAIL | Support email address |

## Troubleshooting

### "Firebase API key not configured"
- Ensure all Firebase environment variables are set in `.env.local`
- Restart the development server after adding env variables

### "Email not sending"
- Verify Brevo API key is correct
- Check that email templates exist with correct IDs
- Ensure Brevo account is active and not in trial period

### "Users not appearing in admin dashboard"
- Verify Firestore database is created
- Check that users collection exists
- Ensure Firestore rules allow reading from users collection

## Future Enhancements

- Email verification link for new signups
- User profile editing
- Password reset functionality
- Two-factor authentication
- User activity logging
- Advanced admin reporting

## Support

For issues or questions, please create an issue in the repository or contact support@indenship.com

## License

This project is private and owned by IndeNship.
