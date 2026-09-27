// Welcome Message
console.log("Welcome to OCTOPUS Dashboard");

// Search Button
const searchBtn = document.querySelector(".search-box button");

searchBtn.addEventListener("click", () => {
    const searchText = document.querySelector(".search-box input").value;

    if (searchText.trim() === "") {
        alert("Please enter something to search.");
    } else {
        alert("Searching for: " + searchText);
    }
});

// Category Buttons
const categoryButtons = document.querySelectorAll(".categories button");

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Category Selected: " + button.innerText);
    });
});

// Apply Buttons
const applyButtons = document.querySelectorAll(".card button");

applyButtons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Application Submitted Successfully!");
    });
});

// Logout Button
const logoutBtn = document.querySelector(".logout-btn");

logoutBtn.addEventListener("click", () => {

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        window.location.href = "login.html";
    }

});