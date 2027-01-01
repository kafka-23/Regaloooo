
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

let attempts = 0;

// VIDEO DE YOUTUBE
const videoURL = "https://www.youtube.com/watch?v=5TCGDYo2jsk";

// BOTÓN SÍ
yesButton.addEventListener("click", () => {

    // Abrir el video
    window.open(videoURL, "_blank", "noopener,noreferrer");

    // Mostrar ventana emergente
    popup.classList.add("show");

});

// CERRAR VENTANA
closePopup.addEventListener("click", () => {
    popup.classList.remove("show");
});

// BOTÓN NO
noButton.addEventListener("click", () => {

    attempts++;

    // Después de 50 intentos
    if (attempts >= 50) {

        let message = document.getElementById("attemptMessage");

        if (!message) {
            message = document.createElement("p");
            message.id = "attemptMessage";
            message.className = "attempt-message";
            message.textContent = "bueno se intento :,v";

            document.querySelector(".card").appendChild(message);
        }

        noButton.style.display = "none";

        return;
    }

    // Calcular una posición aleatoria
    const maxX = window.innerWidth - noButton.offsetWidth - 20;
    const maxY = window.innerHeight - noButton.offsetHeight - 20;

    const randomX = Math.max(10, Math.random() * maxX);
    const randomY = Math.max(10, Math.random() * maxY);

    // Mover el botón
    noButton.style.position = "fixed";
    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";

    noButton.style.transition = "all 0.2s ease";
});

// Cerrar ventana al hacer clic fuera
popup.addEventListener("click", (event) => {
    if (event.target === popup) {
        popup.classList.remove("show");
    }
});
