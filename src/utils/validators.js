// Email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

// Password validation (min 6 chars)
export const validatePassword = (password) => {
  return password && password.length >= 6;
};

// Name validation (not empty)
export const validateName = (name) => {
  return name && name.trim().length > 0;
};
