document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll("nav a");
    const sections = document.querySelectorAll(".section");

    sections.forEach(sec => sec.classList.remove("active"));

    const homeSection = document.getElementById("home");
    if (homeSection) {
        homeSection.classList.add("active");
    }

    navLinks.forEach(link => link.classList.remove("active-link"));

    const homeLink = document.querySelector('nav a[data-section="home"]');
    if (homeLink) {
        homeLink.classList.add("active-link");
    }

    navLinks.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();

            const target = link.dataset.section;
            if (!target) return;

            sections.forEach(sec => sec.classList.remove("active"));

            const sectionToShow = document.getElementById(target);
            if (sectionToShow) {
                sectionToShow.classList.add("active");
            }

            navLinks.forEach(l => l.classList.remove("active-link"));
            link.classList.add("active-link");
        });
    });
});


// forma 
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('successMessage');
const errorMsg = document.getElementById('errorMessage');

form.addEventListener('submit', function(e){
    e.preventDefault(); 
    successMsg.style.display = 'none';
    errorMsg.style.display = 'none';

    fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
    }).then(response => {
        if(response.ok){
            successMsg.style.display = 'block';
            form.reset();
        } else {
            errorMsg.style.display = 'block';
        }
    }).catch(err => {
        errorMsg.style.display = 'block';
    });
});