// Search box animation
const searchBox = document.querySelector("main input");

searchBox.addEventListener("focus", () => {
    searchBox.style.transform = "scale(1.05)";
    searchBox.style.transition = "0.3s";
});

searchBox.addEventListener("blur", () => {
    searchBox.style.transform = "scale(1)";
});

// Typing effect for placeholder
const text = [
    "Search for restaurant...",
    "Search for cuisine...",
    "Search for a dish..."
];

let i = 0;
setInterval(() => {
    searchBox.setAttribute("placeholder", text[i]);
    i = (i + 1) % text.length;
}, 2000);

// Navbar fade in effect
const navItems = document.querySelectorAll("ul li");

navItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(-20px)";
    setTimeout(() => {
        item.style.transition = "all 0.5s ease";
        item.style.opacity = "1";
        item.style.transform = "translateY(0)";
    }, index * 300);
});

// Footer dynamic year
const footer = document.querySelector("footer");
footer.innerHTML = `Copyright © ${new Date().getFullYear()} | All rights reserved`;