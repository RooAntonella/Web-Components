//  VARIABLES GLOBALES 
const SPACE_ID = "nnpbwvuniahb";
const ACCESS_TOKEN = "P6E05-fk7w0Kzm0S_CmJ_5p44T2lfqLL5IY5VZDEwvc";

//  MAIN 
function main() {
  const headerContainer = document.querySelector(".header");
  if (headerContainer) addHeader(headerContainer);

  const footerContainer = document.querySelector(".footer");
  if (footerContainer) addFooter(footerContainer);

  fetchHero();
  fetchServiciosHome();
}

document.addEventListener("DOMContentLoaded", main);

//  FETCH HERO 
async function fetchHero() {
  try {
    const response = await fetch(
      `https://cdn.contentful.com/spaces/${SPACE_ID}/environments/master/entries?access_token=${ACCESS_TOKEN}&content_type=hero`
    );

    const data = await response.json();
    const item = data.items[0];

    const titleEl = document.querySelector(".hero-title");
    const textEl = document.querySelector(".hero-text");
    const btnEl = document.querySelector(".hero-btn");
    const imgEl = document.querySelector(".hero-img");

    if (!item) return;

    titleEl.textContent = item.fields.title;
    textEl.textContent =
      item.fields.description.content[0].content[0].value;

    btnEl.textContent = item.fields.buttonText;
    btnEl.href = item.fields.buttonLink;

    const imgId = item.fields.image.sys.id;
    const asset = data.includes.Asset.find(a => a.sys.id === imgId);

    imgEl.src = "https:" + asset.fields.file.url;
    imgEl.alt = asset.fields.title || "Hero image";

  } catch (error) {
    console.error("❌ Error obteniendo Hero:", error);
  }
}

//  FETCH SERVICIOS HOME 
async function fetchServiciosHome() {
  try {
    const response = await fetch(
      `https://cdn.contentful.com/spaces/${SPACE_ID}/environments/master/entries?access_token=${ACCESS_TOKEN}&content_type=service&include=2
`
    );

    const data = await response.json();

    renderServiciosHome(
      data.items,
      data.includes?.Asset || []
    );

  } catch (error) {
    console.error("❌ Error obteniendo servicios:", error);
  }
}

//  RENDER SERVICIOS HOME 
function renderServiciosHome(servicios, assets) {
  const container = document.querySelector(".servicios-grid");
  if (!container) return;

  container.innerHTML = "";

  servicios.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("servicio-card");

    let imageHTML = "";

    const mediaId = item.fields.media?.sys?.id;

    if (mediaId) {
      const asset = assets.find(a => a.sys.id === mediaId);

      if (asset?.fields?.file?.url) {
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
