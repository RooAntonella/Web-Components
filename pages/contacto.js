function main() {
  const headerContainer = document.querySelector(".header");
  addHeader(headerContainer);

  const footerContainer = document.querySelector(".footer");
  addFooter(footerContainer);

  initForm();
}

main();

// ================== FORM ==================
function initForm() {
  const form = document.querySelector(".contacto-form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    try {
      const response = await fetch(
        "https://apx.school/api/utils/email-to-student",
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify({
            to: email,
            message: `Nombre: ${name}\nEmail: ${email}\n\n${message}`,
          }),
        }
      );

      if (response.ok) {
        alert("Mensaje enviado correctamente 👍");
        form.reset();
      } else {
        alert("Error al enviar el mensaje");
      }

    } catch (error) {
      console.error("Error enviando formulario:", error);
    }
  });
}
