
const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector("nav ul");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});


const form = document.getElementById("contactForm");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Merci pour votre message !");
    form.reset();
});

const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {
    const triggerBottom = window.innerHeight / 5 * 4;
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if(sectionTop < triggerBottom){
            section.classList.add('fade-in');
        }
    });
});

let slideIndex = 0;

function showSlides() {
  let slides = document.getElementsByClassName("slide");
  let dots = document.getElementsByClassName("dot");

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }

  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";

  setTimeout(showSlides, 3000);
}


showSlides();


const tilts = document.querySelectorAll('.tilt');

tilts.forEach(tilt => {
    tilt.addEventListener('mousemove', (e) => {
        const width = tilt.offsetWidth;
        const height = tilt.offsetHeight;
        const x = e.offsetX;
        const y = e.offsetY;

        const rotateY = ((x / width) - 0.5) * 30; // rotation horizontale
        const rotateX = ((y / height) - 0.5) * -30; // rotation verticale

        tilt.querySelector('img').style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.05)`;
    });

    tilt.addEventListener('mouseleave', () => {
        tilt.querySelector('img').style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
    });
});
