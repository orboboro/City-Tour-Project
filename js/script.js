const track = document.querySelector(".hero-track");
const totale = track.children.length;

// Clone della prima foto in fondo, per il passaggio "infinito"
const clone = track.children[0].cloneNode(true);
clone.setAttribute("aria-hidden", "true");
track.appendChild(clone);

let indice = 0;

setInterval(() => {
    indice++;
    track.style.transform = `translateX(-${indice * 100}%)`;
}, 5000);

// Quando arriva sul clone, torna alla prima foto senza animazione
track.addEventListener("transitionend", () => {
    if (indice === totale) {
        track.style.transition = "none";
        indice = 0;
        track.style.transform = "translateX(0)";
        track.offsetHeight;            // forza il browser ad applicare lo stile
        track.style.transition = "";   // riattiva la transizione del CSS
    }
});