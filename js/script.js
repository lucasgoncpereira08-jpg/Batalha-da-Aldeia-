let slides = document.querySelectorAll(".slide");
let index = 0;

function mostrarSlide(i){
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

document.querySelector(".next").onclick = () => {
    index = (index + 1) % slides.length;
    mostrarSlide(index);
}

document.querySelector(".prev").onclick = () => {
    index = (index - 1 + slides.length) % slides.length;
    mostrarSlide(index);
}

setInterval(() => {
    index = (index + 1) % slides.length;
    mostrarSlide(index);
}, 4000);

