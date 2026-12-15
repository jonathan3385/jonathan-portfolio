// Display a welcome message in the browser console
console.log("Welcome to Jonathan's Portfolio!");

// Update the footer year automatically
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Show a message when the contact button is clicked
const contactButton = document.getElementById("contact-button");

if (contactButton) {
  contactButton.addEventListener("click", function () {
    alert("Thanks for your interest! You can contact me through GitHub.");
  });
}
