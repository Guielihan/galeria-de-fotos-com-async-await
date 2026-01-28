const loader = document.getElementById("loader");
const gallery = document.getElementById("gallery");
const errorBox = document.getElementById("error");

const API_URL = "data.json";

const showLoader = () => {
  loader.classList.remove("hidden");
  gallery.classList.add("hidden");
  errorBox.classList.add("hidden");
};

const showGallery = () => {
  loader.classList.add("hidden");
  gallery.classList.remove("hidden");
  errorBox.classList.add("hidden");
};

const showError = () => {
  loader.classList.add("hidden");
  gallery.classList.add("hidden");
  errorBox.classList.remove("hidden");
};

const createCard = (item) => {
  const card = document.createElement("article");
  card.className = "card";

  const image = document.createElement("img");
  image.src = item.file;
  image.alt = item.description;
  image.loading = "lazy";

  const meta = document.createElement("div");
  meta.className = "meta";

  const title = document.createElement("h3");
  title.textContent = item.name;

  const size = document.createElement("span");
  size.textContent = "Formato: SVG";

  meta.append(title, size);
  card.append(image, meta);

  return card;
};

async function fetchPhotos() {
  showLoader();

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Falha ao carregar dados da API.");
    }

    const payload = await response.json();
    const { images } = payload;

    gallery.innerHTML = "";
    images.forEach((item) => gallery.appendChild(createCard(item)));

    showGallery();
  } catch (error) {
    console.error(error);
    showError();
  }
}

fetchPhotos();
