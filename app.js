// Lista de imágenes
const imagenes = [
  { src: 'img/imagen 1.png', alt: 'Imagen 1' },
  { src: 'img/imagen 2.png', alt: 'Imagen 2' },
  { src: 'img/imagen 3.png', alt: 'Imagen 3' }
];

// Buscar elementos del HTML
const contenido = document.getElementById('contenido');
const botonAnterior = document.getElementById('anterior');
const botonSiguiente = document.getElementById('siguiente');

let indice = 0;
let slides = [];

// Crear los slides desde la lista
function crearSlides() {
  for (let i = 0; i < imagenes.length; i = i + 1) {
    const imagen = imagenes[i];
    const slide = document.createElement('div');
    slide.className = 'slide';

    if (i === 0) {
      slide.classList.add('activo');
    }

    const img = document.createElement('img');
    img.src = imagen.src;
    img.alt = imagen.alt;

    slide.appendChild(img);
    contenido.appendChild(slide);
    slides.push(slide);
  }
}

// Mostrar un slide según el índice
function mostrarSlide() {
  slides.forEach(function(slide, i) {
    if (i === indice) {
      slide.classList.add('activo');
    } else {
      slide.classList.remove('activo');
    }
  });
}

// Cuando se hace clic en siguiente
botonSiguiente.addEventListener('click', function() {
  indice = indice + 1;

  if (indice >= slides.length) {
    indice = 0;
  }

  mostrarSlide();
});

// Cuando se hace clic en anterior
botonAnterior.addEventListener('click', function() {
  indice = indice - 1;

  if (indice < 0) {
    indice = slides.length - 1;
  }

  mostrarSlide();
});

// Ejecutar al cargar la página
crearSlides();
mostrarSlide();