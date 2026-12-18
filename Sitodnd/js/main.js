// =====================================
// PUBBLICITA' CASUALI
// =====================================

const advertisements = [
    "assets/Pubblicita/Divani.png",
    "assets/Pubblicita/Lasagna.jpg",
    "assets/Pubblicita/Stronzies.jpg"
];

function loadAdvertisements() {
    const adImages = document.querySelectorAll(".random-ad");

    adImages.forEach(image => {
        const randomIndex = Math.floor(
            Math.random() * advertisements.length
        );

        image.src = advertisements[randomIndex];

        image.onerror = function() {
            this.alt = "Pubblicità non disponibile";
        };
    });
}

document.addEventListener("DOMContentLoaded", () => {
    loadAdvertisements();
});