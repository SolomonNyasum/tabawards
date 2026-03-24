document.addEventListener("DOMContentLoaded", function() {

    const faders = document.querySelectorAll(".fade-in");

    const appearOptions = {
        threshold: 0.2
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

});

const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.2
};

const appearOnScroll = new IntersectionObserver(function(
    entries,
    appearOnScroll
) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add("show");
            appearOnScroll.unobserve(entry.target);
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
navLinks.classList.toggle("active");
});

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function(){

if(window.scrollY > 40){

navbar.style.background = "rgba(17,17,17,0.75)";
navbar.style.boxShadow = "0 5px 25px rgba(0,0,0,0.6)";

}
else{

navbar.style.background = "rgba(17,17,17,0.35)";
navbar.style.boxShadow = "none";

}

});

const eventDate = new Date("Oct 20, 2026 17:00:00").getTime();

const totalDays = Math.floor((eventDate - new Date()) / (1000*60*60*24));

setInterval(() => {

const now = new Date().getTime();
const distance = eventDate - now;

const days = Math.floor(distance / (1000*60*60*24));
const hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
const minutes = Math.floor((distance % (1000*60*60)) / (1000*60));
const seconds = Math.floor((distance % (1000*60)) / 1000);

document.getElementById("days").innerText = days;
document.getElementById("hours").innerText = hours;
document.getElementById("minutes").innerText = minutes;
document.getElementById("seconds").innerText = seconds;

const circumference = 377;

document.getElementById("days-circle").style.strokeDashoffset =
circumference - (days / totalDays) * circumference;

document.getElementById("hours-circle").style.strokeDashoffset =
circumference - (hours / 24) * circumference;

document.getElementById("minutes-circle").style.strokeDashoffset =
circumference - (minutes / 60) * circumference;

document.getElementById("seconds-circle").style.strokeDashoffset =
circumference - (seconds / 60) * circumference;

},1000);
