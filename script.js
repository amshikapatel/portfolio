window.onload = function () {
    alert("Welcome to Amshika's Portfolio Website!");
};

const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    if (link.href === window.location.href) {
        link.style.color = "yellow";
    }
});