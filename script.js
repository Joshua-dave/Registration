document.getElementById("regForm").addEventListener("submit", function(event) {
  event.preventDefault();

  // Clear old error messages
  const errorIds = [
    "nameError", "dobError", "genderError", "contactError", "emailError",
    "addressError", "studentIDError", "courseError", "yearError",
    "passwordError", "confirmPasswordError"
  ];
  errorIds.forEach(id => document.getElementById(id).innerText = "");

  // Get values
  const fullname = document.getElementById("fullname").value.trim();
  const dob = document.getElementById("dob").value;
  const gender = document.getElementById("gender").value;
  const contact = document.getElementById("contact").value.trim();
  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();
  const studentID = document.getElementById("studentID").value.trim();
  const course = document.getElementById("course").value;
  const yearLevel = document.getElementById("yearLevel").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  let isValid = true;

  // Name
  if (fullname === "") {
    document.getElementById("nameError").innerText = "Full name is required.";
    isValid = false;
  }

  // Date of Birth
  if (dob === "") {
    document.getElementById("dobError").innerText = "Date of birth is required.";
    isValid = false;
  }

  // Gender
  if (gender === "") {
    document.getElementById("genderError").innerText = "Please select gender.";
    isValid = false;
  }

  // Contact Number (Philippine format: 11 digits starting with 09)
  const contactPattern = /^09\d{9}$/;
  if (contact === "") {
    document.getElementById("contactError").innerText = "Contact number is required.";
    isValid = false;
  } else if (!contactPattern.test(contact)) {
    document.getElementById("contactError").innerText = "Enter a valid contact number (e.g. 09123456789).";
    isValid = false;
  }

  // Email
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email === "") {
    document.getElementById("emailError").innerText = "Email is required.";
    isValid = false;
  } else if (!email.match(emailPattern)) {
    document.getElementById("emailError").innerText = "Enter a valid email address.";
    isValid = false;
  }

  // Address
  if (address === "") {
    document.getElementById("addressError").innerText = "Address is required.";
    isValid = false;
  }

  // Student ID
  if (studentID === "") {
    document.getElementById("studentIDError").innerText = "Student ID is required.";
    isValid = false;
  }

  // Course
  if (course === "") {
    document.getElementById("courseError").innerText = "Please select a course.";
    isValid = false;
  }

  // Year Level
  if (yearLevel === "") {
    document.getElementById("yearError").innerText = "Select your year level.";
    isValid = false;
  }

  // Password
  if (password === "") {
    document.getElementById("passwordError").innerText = "Password is required.";
    isValid = false;
  } else if (password.length < 6) {
    document.getElementById("passwordError").innerText = "Password must be at least 6 characters.";
    isValid = false;
  }

  // Confirm Password
  if (confirmPassword === "") {
    document.getElementById("confirmPasswordError").innerText = "Please confirm your password.";
    isValid = false;
  } else if (confirmPassword !== password) {
    document.getElementById("confirmPasswordError").innerText = "Passwords do not match.";
    isValid = false;
  }

  // If all validations pass
  if (isValid) {
    const successMsg = document.getElementById("successMessage");
    successMsg.style.display = "block";
    successMsg.textContent = `🎓 Registration Successful! Welcome, ${fullname}.`;
    document.getElementById("regForm").reset();

    // Hide message automatically after 5 seconds (optional)
    setTimeout(() => {
      successMsg.style.display = "none";
    }, 5000);
  }
});

// Show/Hide Password
document.getElementById("showPassword").addEventListener("change", function() {
  const passwordField = document.getElementById("password");
  const confirmPasswordField = document.getElementById("confirmPassword");

  if (this.checked) {
    passwordField.type = "text";
    confirmPasswordField.type = "text";
  } else {
    passwordField.type = "password";
    confirmPasswordField.type = "password";
  }
});