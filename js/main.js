document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = document.getElementById("formMsg");
  msg.textContent = "Thank you! Our team will call you within 24 hours.";
  e.target.reset();
});