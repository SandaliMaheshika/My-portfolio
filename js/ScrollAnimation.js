// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    '.reveal, .section, .skill-card, .project-card, .contact-info, #contactForm'
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

        } else {

            entry.target.classList.remove('show');

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {

    element.classList.add('reveal');

    observer.observe(element);

});