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

export function validateName(name) {
  return name.trim().length < 3 ? "Name must be at least 3 characters" : "";
}

// Used in the browser and on the server, so both follow the same rules
export function validateImage(file) {
  const types = ["image/jpeg", "image/png", "image/webp"];

  if (!types.includes(file?.type)) return "Please choose a JPG, PNG or WebP picture";
  if (file.size > 4 * 1024 * 1024) return "The picture must be smaller than 4 MB";
  return "";
}
