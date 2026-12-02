
// Reveal sections when scrolling

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.12
});

sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
});


// Update footer year automatically

const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Disha Prasad J B. All Rights Reserved.`;
}


// Close navigation after selecting a link on mobile

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        document.activeElement.blur();
    });
});
