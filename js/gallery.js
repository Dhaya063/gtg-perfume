/* =========== Gallery Slide Show =========== */

const images = [
  "assets/images/slideshow1.png",
  "assets/images/slideshow2.jpg",
  "assets/images/slideshow3.jpg",
  "assets/images/slideshow4.jpg",
   "assets/images/slideshow5.jpg",
  "assets/images/slideshow2.jpg",
  "assets/images/slideshow3.jpg",
  "assets/images/slideshow4.jpg",
   "assets/images/slideshow5.jpg"
];

let current = 0;
const mainImage = document.getElementById("mainImage");
const thumbs = document.querySelectorAll(".thumb");
const dots = document.querySelectorAll(".dot");

function updateGallery(index) {
  current = index;
  mainImage.src = images[current];

  thumbs.forEach(t => t.classList.remove("active"));
  dots.forEach(d => d.classList.remove("active"));

  thumbs.forEach(t => {
    if (Number(t.dataset.index) === current) {
      t.classList.add("active");
    }
  });

  dots[current].classList.add("active");
}

document.getElementById("next").onclick = () => {
  updateGallery((current + 1) % images.length);
};

document.getElementById("prev").onclick = () => {
  updateGallery((current - 1 + images.length) % images.length);
};

thumbs.forEach(thumb => {
  thumb.onclick = () => updateGallery(Number(thumb.dataset.index));
});


/* =========== Radio Buttons =========== */
const radios = document.querySelectorAll('input[name="plan"]');
const contents = document.querySelectorAll('.subscription-content');

radios.forEach(radio => {
  radio.addEventListener('change', () => {
    contents.forEach(content => {
      content.classList.toggle(
        'active',
        content.dataset.plan === radio.value
      );
    });
  });
});