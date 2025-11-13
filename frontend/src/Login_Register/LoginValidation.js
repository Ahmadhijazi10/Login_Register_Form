function Validation(formData) {
  let errors = {};
  const email_Pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const password_Pattern = /^.{8,}$/;

  if (!formData.email.trim()) {
    errors.email = "Email is required";
  } else if (!email_Pattern.test(formData.email)) {
    errors.email = "Please enter a valid email address";
  }

  if (!formData.password) {
    errors.password = "Password is required";
  } else if (!password_Pattern.test(formData.password)) {
    errors.password = "Password must be at least 8 characters";
  }

  return errors;
}

export default Validation;