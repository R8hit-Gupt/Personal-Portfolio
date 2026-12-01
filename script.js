
// Welcome message when the website loads
window.addEventListener("load", function () {
    console.log("Welcome to my personal portfolio!");
});


// Highlight active navigation link while scrolling
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.style.color = "#55516b";

        if (link.getAttribute("href") === "#" + currentSection) {
            link.style.color = "#db2777";
        }

    });

});
