const hamburger = document.querySelector(".hamburger")
const navMenu = document.querySelector(".nav-menu")
const icon = document.querySelector('.icon')

/* Setting the default background color to white and the default text color to black. */
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active")
    navMenu.classList.toggle("active")
})

/* This is a forEach loop that is iterating over all the nav-links and adding an event listener to each
one. When the nav-link is clicked, the hamburger, nav-menu, and icon are all removed of their active
class. */
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active")
    navMenu.classList.remove("active")
    icon.classList.remove("open")
}))

const emailBtn = document.getElementById('email-btn');
const callBtn = document.getElementById('call-btn');
const contactInfo = document.getElementById('contact-info');

emailBtn.addEventListener('click', () => {
    contactInfo.textContent = 'john.doe@example.com';
});

callBtn.addEventListener('click', () => {
    contactInfo.textContent = '+1 (555) 123-4567';
});
