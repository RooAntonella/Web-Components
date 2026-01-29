function addHeader(el) {
  const header = document.createElement("div");
  header.innerHTML = `
    <header class="site-header">
      <div class="header-container">
        <a href="index.html" class="logo">RooDev</a>

        <nav class="nav-desktop">
          <a href="portfolio.html">Portfolio</a>
          <a href="servicios.html">Servicios</a>
          <a href="contacto.html">Contacto</a>
        </nav>

        <div class="menu-button">
          <img src="./img/menu.png" alt="menu" />
        </div>

        <div class="nav-mobile hidden">
          <button class="close-menu">X</button>
          <a href="portfolio.html">Portfolio</a>
          <a href="servicios.html">Servicios</a>
          <a href="contacto.html">Contacto</a>
        </div>
      </div>
    </header>
  `;

  el.appendChild(header);

  const menuBtn = header.querySelector(".menu-button");
  const navMobile = header.querySelector(".nav-mobile");
  const closeBtn = header.querySelector(".close-menu");
  const mobileLinks = navMobile.querySelectorAll("a");

  
  menuBtn.addEventListener("click", () => {
    navMobile.classList.remove("hidden");
  });

 
  closeBtn.addEventListener("click", () => {
    navMobile.classList.add("hidden");
  });

  
  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMobile.classList.add("hidden");
    });
  });
}

