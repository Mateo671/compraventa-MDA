// Array con las rutas de las imágenes para el carrusel
const images = [
  "/styles/img/home/home1/diseno.de.casas.2.jpg",
  "/styles/img/home/home1/diseno-de-interiores-casas-pequenas.webp",
  "../img/casa3.jpg",
];

let currentIndex = 0; // Índice actual de la imagen mostrada

// Seleccionamos los elementos del DOM
const carouselImage = document.getElementById("carousel-image");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

// Función para actualizar la imagen mostrada en el carrusel
function updateImage() {
  carouselImage.src = images[currentIndex];
}

// Evento para ir a la imagen anterior
prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) currentIndex = images.length - 1; // Volver al final
  updateImage();
});

// Evento para ir a la imagen siguiente
nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= images.length) currentIndex = 0; // Volver al inicio
  updateImage();
});
