const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateLogin({email, password}) {
  const errors = {};
  const trimmedEmail = (email ?? "").trim();

  if (!trimmedEmail) {
    errors.email = "Email is required."
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Enter a valid email address."
  }

  if (!password) {
    errors.password = "Password is required."
  }

  return errors;
}

function validateSignUp({email, password, confirmPassword}) {
  const errors = {};
  const trimmedEmail = (email ?? "").trim();

  if (!trimmedEmail) {
    errors.email = "Email is required."
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Enter a valid email address."
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.trim().length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords don't match.";
  }

  return errors;
}

export { validateLogin, validateSignUp };