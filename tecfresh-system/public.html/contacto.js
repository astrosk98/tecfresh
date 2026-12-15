
document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("contactoForm");
    const mensaje = document.getElementById("contactoMensaje");

    if (!formulario) return;

    formulario.addEventListener("submit", (e) => {

        e.preventDefault();

        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        mensaje.textContent =
            "Tu formulario está listo. Próximamente conectaremos el envío real.";

        mensaje.style.color = "#168347";

    });

});
