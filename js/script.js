// Display a welcome message in the browser console
console.log("Welcome to Jonathan's Portfolio!");

// Update the footer year automatically
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
