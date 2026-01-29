// ================== VARIABLES GLOBALES ==================
const SPACE_ID = "nnpbwvuniahb";
const ACCESS_TOKEN = "P6E05-fk7w0Kzm0S_CmJ_5p44T2lfqLL5IY5VZDEwvc";

// ================== INIT ==================
function main() {
  const headerContainer = document.querySelector(".header");
  addHeader(headerContainer);

  const footerContainer = document.querySelector(".footer");
  addFooter(footerContainer);

  fetchPortfolio();
}

document.addEventListener("DOMContentLoaded", main);

// ================== FETCH PORTFOLIO ==================
async function fetchPortfolio() {
  try {
    const response = await fetch(
      `https://cdn.contentful.com/spaces/${SPACE_ID}/environments/master/entries?access_token=${ACCESS_TOKEN}&content_type=portfolio`
    );

    const data = await response.json();
    renderPortfolio(data.items, data.includes?.Asset || []);

  } catch (error) {
    console.error("❌ Error obteniendo portfolio:", error);
  }
}

// ================== RENDER PORTFOLIO ==================
function renderPortfolio(items, assets) {
  const container = document.querySelector(".portfolio-grid");
  if (!container) return;

  items.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("portfolio-card");

    // Imagen
    let imageHTML = "";
    if (item.fields.image?.sys?.id) {
      const asset = assets.find(a => a.sys.id === item.fields.image.sys.id);
      if (asset) {
        imageHTML = `<img src="https:${asset.fields.file.url}" alt="${item.fields.title}" />`;
      }
    }

    // Descripción
    let description = "";
    if (typeof item.fields.description === "string") {
      description = item.fields.description;
    } else {
      description = item.fields.description?.content?.[0]?.content?.[0]?.value || "";
    }

    card.innerHTML = `
      ${imageHTML}
      <h3>${item.fields.title}</h3>
      <p>${description}</p>
    `;

    container.appendChild(card);
  });
}
