import axios from 'axios';
import { brevoConfig } from '../config/brevo';

const brevoClient = axios.create({
  baseURL: brevoConfig.apiUrl,
  headers: {
    'api-key': brevoConfig.apiKey,
    'Content-Type': 'application/json',
  },
});

// Send verification email to new user
export async function sendVerificationEmail(email, userName, role) {
  try {
    const response = await brevoClient.post('/smtp/email', {
      to: [{ email }],
      templateId: 1, // Update with your actual Brevo template ID
      params: {
        userName,
        role,
        verificationLink: `${window.location.origin}/verify?email=${encodeURIComponent(email)}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error sending verification email:', error);
    throw error;
  }
}

// Send approval notification email
export async function sendApprovalEmail(email, userName) {
  try {
    const response = await brevoClient.post('/smtp/email', {
      to: [{ email }],
      templateId: 2, // Update with your actual Brevo template ID
      params: {
        userName,
        loginLink: `${window.location.origin}/login`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error sending approval email:', error);
    throw error;
  }
}

// Send rejection notification email
export async function sendRejectionEmail(email, userName, reason = '') {
  try {
    const response = await brevoClient.post('/smtp/email', {
      to: [{ email }],
      templateId: 3, // Update with your actual Brevo template ID
      params: {
        userName,
        reason,
        supportEmail: process.env.REACT_APP_SUPPORT_EMAIL,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error sending rejection email:', error);
    throw error;
  }
}

// Send admin notification about new signup
export async function sendAdminNotification(adminEmail, signupDetails) {
  try {
    const response = await brevoClient.post('/smtp/email', {
      to: [{ email: adminEmail }],
      templateId: 4, // Update with your actual Brevo template ID
      params: {
        userName: signupDetails.name,
        userEmail: signupDetails.email,
        userRole: signupDetails.role,
        dashboardLink: `${window.location.origin}/admin/dashboard`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error sending admin notification:', error);
    throw error;
  }
}
