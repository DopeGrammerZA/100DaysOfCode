// // Get the hamburger and the navbar
const humberger = document.getElementById('humburger');
const navbar = document.querySelector('.navbar ul');

// Add a click event listener to the hamburger icon
humberger.addEventListener('click', () => {
    // Toggle the "active" class on navbar (this will show/hide it)
    navbar.classList.toggle('active');
})

// JavaScript to handle button click
button = document.getElementById('js-button');

button.addEventListener('click', function() { 
    if (button.style.backgroundColor === "red" || button.style.backgroundColor === "var(--primary-color)") {
      button.style.backgroundColor = "blue";
      button.textContent = "Clicked";

    } else {
      button.style.backgroundColor = "red";
      button.textContent = "Clicked Again";
    }
    alert("Hip Hip Hooray! You clicked the button!");
});

