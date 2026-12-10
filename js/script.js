// // ==========================================================
// // LIGHT / DARK MODE TOGGLE
// // ==========================================================

// // 1. Find the things we need on the page
// const toggleButton = document.getElementById("theme-toggle"); // the button
// const root = document.documentElement;                         // the <html> element

// // 2. Update the button text so it shows what the NEXT click will do
// function updateButtonText() {
//   if (root.getAttribute("data-theme") === "dark") {
//     toggleButton.textContent = "Light mode";
//   } else {
//     toggleButton.textContent = "Dark mode";
//   }
// }

// // 3. When the page loads, check if the visitor chose dark mode before
// const savedTheme = localStorage.getItem("theme");
// if (savedTheme === "dark") {
//   root.setAttribute("data-theme", "dark");
// }
// updateButtonText();

// // 4. When the button is clicked, switch between light and dark
// toggleButton.addEventListener("click", function () {
//   if (root.getAttribute("data-theme") === "dark") {
//     // Currently dark -> go back to light
//     root.removeAttribute("data-theme");
//     localStorage.setItem("theme", "light");
//   } else {
//     // Currently light -> go dark
//     root.setAttribute("data-theme", "dark");
//     localStorage.setItem("theme", "dark");
//   }
//   updateButtonText();
// });
