const images = [
    "assets/images/product1.png",
    "assets/images/product2.png",
    "assets/images/product3.png"
];

let current = 0;
const mainImage = document.getElementById("mainImage");

document.getElementById("next").onclick = () => {
    current = (current + 1) % images.length;
    mainImage.src = images[current];
};

document.getElementById("prev").onclick = () => {
    current = (current - 1 + images.length) % images.length;
    mainImage.src = images[current];
};

document.querySelectorAll(".thumbnails img").forEach(img => {
    img.onclick = () => {
        current = img.dataset.index;
        mainImage.src = images[current];
    };
});
