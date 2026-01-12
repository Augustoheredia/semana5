// Seleccionamos los elementos del DOM
const imageUrlInput = document.getElementById('imageUrl');
const addBtn = document.getElementById('addBtn');
const deleteBtn = document.getElementById('deleteBtn');
const gallery = document.getElementById('gallery');

// Función para agregar imagen
function addImage() {
    const url = imageUrlInput.value;

    if (url === "") {
        alert("Por favor, ingresa una URL válida.");
        return;
    }

    // Crear el elemento img
    const newImg = document.createElement('img');
    newImg.src = url;
    newImg.classList.add('gallery-item');

    // Evento para seleccionar imagen
    newImg.addEventListener('click', () => {
        // Quitar la clase 'selected' de cualquier otra imagen
        const currentSelected = document.querySelector('.selected');
        if (currentSelected) {
            currentSelected.classList.remove('selected');
        }
        // Agregar a la actual
        newImg.classList.add('selected');
    });

    // Agregar a la galería y limpiar input
    gallery.appendChild(newImg);
    imageUrlInput.value = "";
}

// Función para eliminar imagen seleccionada
deleteBtn.addEventListener('click', () => {
    const selectedImg = document.querySelector('.selected');
    if (selectedImg) {
        selectedImg.remove();
    } else {
        alert("Selecciona una imagen primero haciendo clic en ella.");
    }
});

// Evento de botón
addBtn.addEventListener('click', addImage);

// Tajo de teclado: Agregar con la tecla 'Enter'
imageUrlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addImage();
    }
});