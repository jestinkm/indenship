import emailjs from '@emailjs/browser';

// Initialize EmailJS
emailjs.init(process.env.REACT_APP_EMAILJS_PUBLIC_KEY);

const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;

// Send verification email to new user
export async function sendVerificationEmail(email, userName, role) {
  try {
    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      to_email: email,
      user_name: userName,
      user_role: role,
      email_type: 'verification',
      verification_link: `${window.location.origin}/verify?email=${encodeURIComponent(email)}`,
    });
    return response;
  } catch (error) {
    console.error('Error sending verification email:', error);
    throw error;
  }
}

// Send approval notification email
export async function sendApprovalEmail(email, userName) {
  try {
    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      to_email: email,
      user_name: userName,
      email_type: 'approval',
      login_link: `${window.location.origin}/login`,
    });
    return response;
  } catch (error) {
    console.error('Error sending approval email:', error);
    throw error;
  }
}

// Send rejection notification email
export async function sendRejectionEmail(email, userName, reason = '') {
  try {
    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      to_email: email,
      user_name: userName,
      email_type: 'rejection',
      rejection_reason: reason || 'Your account request does not meet our criteria.',
      support_email: process.env.REACT_APP_SUPPORT_EMAIL,
    });
    return response;
  } catch (error) {
    console.error('Error sending rejection email:', error);
    throw error;
  }
}

// Send admin notification about new signup
export async function sendAdminNotification(adminEmail, signupDetails) {
  try {
    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      to_email: adminEmail,
      user_name: signupDetails.name,
      user_email: signupDetails.email,
      user_role: signupDetails.role,
      email_type: 'admin_notification',
      dashboard_link: `${window.location.origin}/admin/dashboard`,
    });
    return response;
  } catch (error) {
    console.error('Error sending admin notification:', error);
    throw error;
  }
}
