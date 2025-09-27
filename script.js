document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); 

    const fname = document.getElementById("fname").value.trim();
    const lname = document.getElementById("lname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const country = document.getElementById("country").value;

    // Validation rules
    if (fname === "") {
      alert("Please enter your first name.");
      return;
    }
    if (lname === "") {
      alert("Please enter your last name.");
      return;
    }
    if (email === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }
    if (country === "") {
      alert("Please select your country.");
      return;
    }

    alert("✅ Form submitted successfully!");
    form.reset(); 
  });
});