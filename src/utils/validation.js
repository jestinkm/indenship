// Email validation
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Password validation
export function isValidPassword(password) {
  return password && password.length >= 6;
}

// Password match validation
export function passwordsMatch(password, confirmPassword) {
  return password === confirmPassword;
}

// Form validation errors
export const ValidationErrors = {
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PASSWORD: 'Password must be at least 6 characters',
  PASSWORDS_DO_NOT_MATCH: 'Passwords do not match',
  REQUIRED_FIELD: 'This field is required',
  INVALID_ROLE: 'Please select a valid role',
};

// Validate signup form
export function validateSignupForm(formData) {
  const errors = {};

  if (!formData.name || formData.name.trim() === '') {
    errors.name = ValidationErrors.REQUIRED_FIELD;
  }

  if (!formData.email || formData.email.trim() === '') {
    errors.email = ValidationErrors.REQUIRED_FIELD;
  } else if (!isValidEmail(formData.email)) {
    errors.email = ValidationErrors.INVALID_EMAIL;
  }

  if (!formData.password) {
    errors.password = ValidationErrors.REQUIRED_FIELD;
  } else if (!isValidPassword(formData.password)) {
    errors.password = ValidationErrors.INVALID_PASSWORD;
  }

  if (!formData.confirmPassword) {
    errors.confirmPassword = ValidationErrors.REQUIRED_FIELD;
  } else if (!passwordsMatch(formData.password, formData.confirmPassword)) {
    errors.confirmPassword = ValidationErrors.PASSWORDS_DO_NOT_MATCH;
  }

  if (!formData.role || formData.role === '') {
    errors.role = ValidationErrors.INVALID_ROLE;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

// Validate login form
export function validateLoginForm(formData) {
  const errors = {};

  if (!formData.email || formData.email.trim() === '') {
    errors.email = ValidationErrors.REQUIRED_FIELD;
  } else if (!isValidEmail(formData.email)) {
    errors.email = ValidationErrors.INVALID_EMAIL;
  }

  if (!formData.password) {
    errors.password = ValidationErrors.REQUIRED_FIELD;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
