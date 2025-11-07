// Get the hamburger and the navbar
const humberger = document.getElementById('humburger');
const navbar = document.querySelector('.navbar ul');

// Add a click event listener to the hamburger icon
humberger.addEventListener('click', () => {
    // Toggle the "active" class on navbar (this will show/hide it)
    navbar.classList.toggle('active');
})