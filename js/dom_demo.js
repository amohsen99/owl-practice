// --- 1. Window vs Document ---
console.log("--- Global Objects ---");
console.log("Browser Window Width:", window.innerWidth);
console.log("Page Title from Document:", document.title);

// --- 2. querySelector Demo ---
const title = document.querySelector("#main-title");
const button = document.querySelector("#demo-btn");
const output = document.querySelector("#demo-output");

// --- 3. Interaction Demo ---
button.addEventListener("click", () => {
  // Changing the DOM using local logic
  title.style.color = "red";
  output.textContent = "Button was clicked! The title color changed.";

  // Using window for a browser-level action
  window.alert("DOM change complete!");
});

// Why use window?
// We use window for things outside the HTML page,
// like window.location.href or window.localStorage.
