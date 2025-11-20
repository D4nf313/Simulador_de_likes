// Capturamos elementos del DOM
const textarea = document.querySelector(".fb-textarea");
const fileInput = document.getElementById("postImage");
const publishBtn = document.getElementById("publishBtn");
const postsContainer = document.getElementById("postsContainer");
const modal = new bootstrap.Modal(document.getElementById("postModal"));
// Variables para guardar datos
let selectedImage = null;
let writtenText = "";
let posts = [];

// Función para activar/desactivar el botón
function checkForm() {
  if (writtenText.trim() !== "" || selectedImage !== null) {
    publishBtn.classList.remove("disabled");
    publishBtn.removeAttribute("disabled");
  } else {
    publishBtn.classList.add("disabled");
    publishBtn.setAttribute("disabled", true);
  }
}

// Detectar texto
textarea.addEventListener("input", () => {
  writtenText = textarea.value;
  console.log("Texto:", writtenText);
  checkForm();
});

// Detectar imagen
fileInput.addEventListener("change", (event) => {
  selectedImage = event.target.files[0] || null;
  console.log("Imagen:", selectedImage);
  checkForm();
});

// Click en publicar
publishBtn.addEventListener("click", () => {
  console.log("click");
  const text = textarea.value.trim();
  const file = fileInput.files[0];

  if (!text && !file) return;

  let imageURL = "";
  if (file) {
    imageURL = URL.createObjectURL(file);
  }

  // Crear objeto del post
  const newPost = {
    id: Date.now(),
    texto: text,
    imagen: imageURL,
    fecha: new Date().toLocaleString(),
    likes: 0,
  };

  // Guardar en el array
  posts.push(newPost);

  // Renderizar
  renderPosts();

  // Reset modal
  textarea.value = "";
  fileInput.value = "";
  publishBtn.classList.add("disabled");
  publishBtn.disabled = true;

  modal.hide();
});

function renderPosts() {
  console.log("renderpost");
  postsContainer.innerHTML = ""; // limpiar

  posts
    .slice()
    .reverse()
    .forEach((post) => {
      const card = document.createElement("div");
      card.classList.add("card", "mb-3", "shadow-sm");

      card.innerHTML = `
      <div class="card-body">
        <div class="d-flex align-items-center mb-2">
          <div class="fb-profile-icon d-flex justify-content-center align-items-center me-2">
            <i class="bi bi-person-fill"></i>
          </div>
          <div>
            <strong>Daniel Suárez</strong><br>
            <span class="text-muted" style="font-size: 0.85rem;">${
              post.fecha
            }</span>
          </div>
        </div>

        <p class="mb-2">${post.texto}</p>

        ${
          post.imagen
            ? `<img src="${post.imagen}" class="img-fluid rounded mb-2">`
            : ""
        }
      </div>

      <div class="card-footer bg-white d-flex justify-content-around">
          <button class="btn btn-light like-btn" data-id="${post.id}">
          <i class="bi bi-hand-thumbs-up"></i> Me gusta 
              <span style="color=blue" class="ms-1">${post.likes}</span>
          </button>
        <button class="btn btn-light"><i class="bi bi-chat-dots"></i> Comentar</button>
        <button class="btn btn-light"><i class="bi bi-share"></i> Compartir</button>
      </div>
    `;

      postsContainer.appendChild(card);
    });
}

function handleLikeClick(e) {
  // Verifica si se hizo click en un botón de like
  if (!e.target.classList.contains("like-btn")) return;

  const id = e.target.dataset.id;           // obtiene el id del post
  const post = posts.find(p => p.id == id); // encuentra el post
  post.likes++;                              // aumenta los likes

  renderPosts();                             // vuelve a pintar la interfaz
}

// Asignamos la función al contenedor
postsContainer.addEventListener("click", handleLikeClick);
