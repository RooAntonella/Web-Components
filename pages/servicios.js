// ================== VARIABLES GLOBALES ==================
const SPACE_ID = "nnpbwvuniahb";
const ACCESS_TOKEN = "P6E05-fk7w0Kzm0S_CmJ_5p44T2lfqLL5IY5VZDEwvc";
const CONTENT_TYPE = "service";

// ================== MAIN ==================
function main() {
  const headerContainer = document.querySelector(".header");
  addHeader(headerContainer);

  const footerContainer = document.querySelector(".footer");
  addFooter(footerContainer);

  fetchServicios();
}

main();

// ================== FETCH A CONTENTFUL ==================
async function fetchServicios() {
  try {
    const response = await fetch(
      `https://cdn.contentful.com/spaces/${SPACE_ID}/environments/master/entries?access_token=${ACCESS_TOKEN}&content_type=${CONTENT_TYPE}&include=2`
    );

    const data = await response.json();

    console.log("SERVICIOS ITEMS:", data.items);
    console.log("ASSETS:", data.includes?.Asset);

    renderServicios(data.items, data.includes?.Asset || []);

  } catch (error) {
    console.error("❌ Error obteniendo servicios:", error);
  }
}

// ================== RENDER SERVICIOS ==================
function renderServicios(servicios, assets) {
  const container = document.querySelector(".servicios-grid");
  if (!container) return;

  container.innerHTML = "";

  servicios.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("servicio-card");

    let imageHTML = "";

    const mediaLink = item.fields.media;

    if (mediaLink?.sys?.id) {
      const asset = assets.find(
        a => a.sys.id === mediaLink.sys.id
      );

      if (asset) {
        imageHTML = `
          <img
            class="servicio-img"
            src="https:${asset.fields.file.url}"
            alt="${item.fields.title}"
          />
        `;
      }
    }

    card.innerHTML = `
      ${imageHTML}
      <h3 class="servicio-title">${item.fields.title}</h3>
      <p class="servicio-description">${item.fields.description}</p>
    `;

    container.appendChild(card);
  });
}
