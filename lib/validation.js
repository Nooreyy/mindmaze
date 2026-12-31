const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(values) {
  const errors = {};

  if (!emailPattern.test(values.email)) {
    errors.email = "Please enter a valid email";
  }
  if (!values.password) {
    errors.password = "Please enter your password";
  }

  return errors;
}

export function validateRegister(values) {
  const errors = {};

  if (values.name.trim().length < 3) {
    errors.name = "Name must be at least 3 characters";
  }
  if (!emailPattern.test(values.email)) {
    errors.email = "Please enter a valid email";
  }
  if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match";
  }

  return errors;
}

export function validateClue(values) {
  const errors = {};

  if (values.title.trim().length < 3) {
    errors.title = "Title must be at least 3 characters";
  }
  if (values.description.trim().length < 10) {
    errors.description = "Description must be at least 10 characters";
  }
  if (!["Object", "Document"].includes(values.type)) {
    errors.type = "Please choose a type";
  }

  return errors;
}
