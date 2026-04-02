# EmailJS Integration Guide

## Overview
IndeNship now uses **EmailJS** for sending automated emails instead of Brevo. EmailJS provides a simpler, client-side email solution that doesn't require a backend server.

## Your EmailJS Credentials
```
Service ID:  service_xxxxxx
Template ID: template_7kl3a9p
Public Key:  PQnnhKVLFzCLlyDcv
```

## Environment Variables
Add these to your `.env.local` file:
```env
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_7kl3a9p
REACT_APP_EMAILJS_PUBLIC_KEY=PQnnhKVLFzCLlyDcv
REACT_APP_SUPPORT_EMAIL=support@indenship.com
```

## Email Template Setup

Your EmailJS template should include these variables:

### Template Variables
- `{{to_email}}` - Recipient email address
- `{{user_name}}` - User's full name
- `{{email_type}}` - Type of email: "approval", "rejection", "verification", "admin_notification"
- `{{login_link}}` - Link to login page (for approvals)
- `{{rejection_reason}}` - Reason for rejection (for rejections)
- `{{user_role}}` - User's role: "student" or "teacher"
- `{{user_email}}` - User's email address (for admin notifications)
- `{{dashboard_link}}` - Admin dashboard link

### Example Email Template Content

**Subject:**
```
IndeNship - {{email_type}}
```

**Body:**
```
Dear {{user_name}},

{% if email_type == "approval" %}
Congratulations! Your registration has been approved. 
You can now log in at: {{login_link}}
{% endif %}

{% if email_type == "rejection" %}
Unfortunately, your registration was not approved.
Reason: {{rejection_reason}}

For support, contact: support@indenship.com
{% endif %}

{% if email_type == "verification" %}
Welcome to IndeNship! Your registration is pending admin review.
We'll send you an update shortly.
{% endif %}

{% if email_type == "admin_notification" %}
New user registration:
Name: {{user_name}}
Email: {{user_email}}
Role: {{user_role}}
Dashboard: {{dashboard_link}}
{% endif %}

Best regards,
IndeNship Team
```

## Email Sending Functions

The email service (src/services/brevoService.js) exports these functions:

### 1. sendApprovalEmail(email, userName)
Sent when admin approves a user registration.
```javascript
sendApprovalEmail('user@example.com', 'John Doe')
```

### 2. sendRejectionEmail(email, userName, reason)
Sent when admin rejects a user registration.
```javascript
sendRejectionEmail('user@example.com', 'John Doe', 'Reason for rejection')
```

### 3. sendVerificationEmail(email, userName, role)
Sent when a new user signs up (optional - currently not used).
```javascript
sendVerificationEmail('user@example.com', 'John Doe', 'student')
```

### 4. sendAdminNotification(adminEmail, signupDetails)
Sent to admin when a new user registers (optional).
```javascript
sendAdminNotification('admin@indenship.com', {
  name: 'John Doe',
  email: 'john@example.com',
  role: 'student'
})
```

## Testing Email Functionality

1. **Sign up a new user**
   - Navigate to `/signup`
   - Fill in form and select a role
   - Click "Sign Up"

2. **Check email status**
   - Open developer console (F12)
   - Look for any console errors
   - Check inbox for welcome email (if configured)

3. **Approve as admin**
   - Log in with your admin account
   - Go to `/admin/dashboard`
   - Find the pending user
   - Click "Approve"
   - Check user's email for approval message

4. **Monitor EmailJS**
   - Log into https://dashboard.emailjs.com
   - Go to Email Activity
   - View sent emails and any delivery issues

## Troubleshooting

### "EmailJS is not defined"
- Ensure `@emailjs/browser` is installed: `npm install @emailjs/browser`
- Check `.env.local` has the correct credentials
- Restart dev server after installing packages

### "Email failed to send"
- Verify all three credentials are correct (Service ID, Template ID, Public Key)
- Check email service is connected in EmailJS dashboard
- Ensure your email template has the correct variable names
- Check browser console for detailed error messages

### "Template variables not replaced"
- Verify variable names in email template match exactly (case-sensitive)
- Template variables should be `{{variable_name}}` format
- Check the email service function is passing correct parameter names

### "Public Key not valid"
- Copy the Public Key from EmailJS Account Settings
- Paste it exactly as shown (including all characters)
- Restart dev server after changing credentials

## EmailJS Dashboard
Access your account at: https://dashboard.emailjs.com

### Key Areas:
1. **Email Services** - Add/manage email accounts (Gmail, Outlook, etc.)
2. **Email Templates** - Create and edit email templates
3. **Account Settings** - Find your Service ID and Public Key
4. **Email Activity** - Monitor sent emails and delivery status

## Migration from Brevo
If you were using Brevo previously:
1. Delete the old `.env.local` Brevo variables
2. Add new EmailJS variables (see above)
3. The email service functions work the same way
4. No code changes needed in pages/components - they use the service functions

## Next Steps
1. Create an EmailJS account at https://www.emailjs.com
2. Connect your email service (Gmail recommended)
3. Create an email template with the variables listed above
4. Add credentials to `.env.local`
5. Test by signing up and going through the approval flow

## Support
- EmailJS Docs: https://www.emailjs.com/docs/
- EmailJS Status Page: https://status.emailjs.com
- Contact: support@indenship.com
