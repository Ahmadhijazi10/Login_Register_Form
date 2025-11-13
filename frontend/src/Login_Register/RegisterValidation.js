function Validation(formData) {
  let errors = {};
  const email_Pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const password_Pattern = /^.{8,}$/;

  if (formData.username === "") {
    errors.username = "Username is required";
  } else {
    errors.username = "";
  }

  if (formData.email === "") {
    errors.email = "Email is required";
  } else if (!email_Pattern.test(formData.email)) {
    errors.email = "Email Doesn't match the pattern";
  } else {
    errors.email = "";
  }
  
  if (formData.password === "") {
    errors.password = "Password is required";
  } else if (!password_Pattern.test(formData.password)) {
    errors.password = "Password must be at least 8 characters";
  } else {
    errors.password = "";
  }

  return errors;
}

export default Validation;