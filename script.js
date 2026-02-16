const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show");

  if (nav.style.display === "flex") {
    nav.style.display = "none";
  } else {
    nav.style.display = "flex";
  }
});
const track = document.querySelector(".banner-track");
const slides = document.querySelectorAll(".banner");
const next = document.getElementById("next");
const prev = document.getElementById("prev");

let index = 0;

function updateSlider(){
  track.style.transform = `translateX(-${index * 100}%)`;
}

next.onclick = () => {
  index = (index + 1) % slides.length;
  updateSlider();
};

prev.onclick = () => {
  index = (index - 1 + slides.length) % slides.length;
  updateSlider();
};

/* auto slide */
setInterval(() => {
  index = (index + 1) % slides.length;
  updateSlider();
}, 5000);


//