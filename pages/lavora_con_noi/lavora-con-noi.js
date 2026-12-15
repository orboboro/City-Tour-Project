// 1. Array con i 5 percorsi culturali a Napoli
const percorsiNapoli = [
  {
    id: "Tour-Marittimo",
    titolo: "Tour Marittimo - Napoli Fuori Grotta",
    immagine: "../tour/tour_imgs/Baia_Trentaremi.jpg",
    ruolo: "Pagaiando in silenzio lungo il costone tufaceo di Posillipo (da Spiaggetta delle Monache o Riva Fiorita), guiderai il gruppo verso grotte, peschiere romane e calette inaccessibili da terra.",
    competenze: "Studenti di Biologia Marina e Scienze Ambientali (100% kayak o SUP).",
    impegno: "2,5 - 3 ore (30 min di briefing, 1,5 ore di pagaiata, 30-45 min di bagno e citizen science)"
  },
  {
    id: "tour-bici",
    titolo: "Tour in Bici - Sulla Schiena dei Vulcani",
    immagine: "../tour/tour_imgs/averno.jpg",
    ruolo: "Dalla Stazione di Bagnoli condurrai un giro tra crateri spenti (Astroni e Monte Nuovo), mulattiere e antiche strade romane dei Campi Flegrei, spiegando come funziona un vulcano.",
    competenze: "Studenti di Geologia e Scienze Naturali (Gravel, MTB o E-bike).",
    impegno: "3,5 - 4 ore (2 ore di pedalata su 15-20 km e 1,5-2 ore di soste panoramiche e pausa ristoro all'Averno)"
  },
  {
    id: "tour-famiglie",
    titolo: "Tour per Famiglie - I 414 Gradini delle Meraviglie",
    immagine: "../tour/tour_imgs/pedamentina.jpg",
    ruolo: "Da San Martino lungo i 414 gradini della Pedamentina e nel borgo pedonale del Petraio, guiderai un'avventura urbana a misura di bambino tra orti nascosti e cacce al dettaglio.",
    competenze: "Studenti di Pedagogia, Architettura e Beni Culturali (solo a piedi in aree pedonali).",
    impegno: "2 ore (1 ora di discesa lenta con soste nei giardini e 1 ora di giochi didattici e merenda)"
  },
  {
    id: "tour-gastronomico",
    titolo: "Tour Gastronomico - Il Sapore dei Vicoli",
    immagine: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
    ruolo: "Da Porta San Gennaro guiderai i visitatori lontano dalle pizzerie turistiche, alla scoperta di panifici storici, orti urbani comunitari e botteghe del Rione Sanità e dei Vergini.",
    competenze: "Studenti fuori sede appassionati di cultura gastronomica e consumo antispreco (slow walking tour).",
    impegno: "3 ore (1,5 ore di passeggiata tra i vicoli e 1,5 ore di 4-5 micro-tappe di assaggio)"
  },
  {
    id: "tour-culturale",
    titolo: "Tour Culturale - Il Gotico Nascosto",
    immagine: "../tour/tour_imgs/Santa_Maria_Donnaregina.jpg",
    ruolo: "Partendo da Piazza Calenda (Forcella), svelerai chiostri, affreschi trecenteschi (Donnaregina Vecchia, Sant'Eligio) e chiese medievali nascoste nel tessuto popolare senza tecnicismi.",
    competenze: "Studenti di Storia dell'Arte e Conservazione dei Beni Culturali (a piedi, impatto zero).",
    impegno: "2,5 ore (1 ora di spostamenti a piedi e 1,5 ore di visite interne e racconti storici)"
  }
];


// 2. Funzione che genera le 5 card e le 5 checkbox nella pagina
function inizializzaPagina() {
  const grigliaTour = document.getElementById("griglia-tour");
  const contenitoreCheckbox = document.getElementById("checkbox-tour");

  percorsiNapoli.forEach((tour) => {
    // Creazione Card per la User Story 1
    const card = document.createElement("article");
    card.className = "card-tour";
    card.innerHTML = `
      <div>
        <img src="${tour.immagine}" alt="Immagine del tour ${tour.titolo}" class="foto-tour">
        <h3>${tour.titolo}</h3>
        <p>${tour.ruolo}</p>
        <div class="dettaglio-ruolo">
          <p><strong>Competenze utili:</strong> ${tour.competenze}</p>
          <p><strong>Impegno richiesto:</strong> ${tour.impegno}</p>
        </div>
      </div>
      <button type="button" class="btn-scegli" onclick="selezionaTour('${tour.id}')">
        Candidati per questo tour
      </button>
    `;
    grigliaTour.appendChild(card);

    // Creazione Checkbox per la User Story 2
    const labelCheckbox = document.createElement("label");
    labelCheckbox.className = "item-checkbox";
    labelCheckbox.innerHTML = `
      <input type="checkbox" name="tourScelti" value="${tour.titolo}" id="chk-${tour.id}">
      <span>${tour.titolo}</span>
    `;
    contenitoreCheckbox.appendChild(labelCheckbox);
  });

  // Se l'utente ha già impostato l'inglese, traduce subito le card appena generate
  if (localStorage.getItem("linguaSentieri") === "en" && typeof traduciPagina === "function") {
    traduciPagina("en");
  }

}

// 3. Funzione collegata al pulsante della card: seleziona la checkbox e scorre al form
function selezionaTour(idTour) {
  const checkbox = document.getElementById(`chk-${idTour}`);
  if (checkbox) {
    checkbox.checked = true;
  }
  document.getElementById("sezione-candidatura").scrollIntoView({
    behavior: "smooth"
  });
}

// 4. Gestione invio del form e validazione
document.getElementById("form-candidatura").addEventListener("submit", function (event) {
  event.preventDefault();

  const erroreTour = document.getElementById("errore-tour");
  const feedbackInvio = document.getElementById("feedback-invio");
  erroreTour.textContent = "";

  // Controllo che almeno un tour sia stato selezionato
  const checkboxesSelezionate = document.querySelectorAll('input[name="tourScelti"]:checked');
  if (checkboxesSelezionate.length === 0) {
    erroreTour.textContent = "Seleziona almeno un tour per poter inviare la candidatura.";
    return;
  }

  // Raccolta dei dati inseriti dallo studente
  const listaTour = Array.from(checkboxesSelezionate).map((cb) => cb.value);
  const candidatura = {
    nome: document.getElementById("nome").value.trim(),
    cognome: document.getElementById("cognome").value.trim(),
    email: document.getElementById("email").value.trim(),
    telefono: document.getElementById("telefono").value.trim(),
    studi: document.getElementById("studi").value.trim(),
    lingue: document.getElementById("lingue").value.trim(),
    esperienze: document.getElementById("esperienze").value.trim(),
    tourPreferiti: listaTour,
    dataInvio: new Date().toLocaleDateString("it-IT")
  };

  // Salvataggio nel localStorage (utile da mostrare al docente come simulazione di database)
  const candidatureSalvate = JSON.parse(localStorage.getItem("candidatureNapoli")) || [];
  candidatureSalvate.push(candidatura);
  localStorage.setItem("candidatureNapoli", JSON.stringify(candidatureSalvate));

  // Mostra messaggio di conferma
  feedbackInvio.className = "feedback-visibile";
  feedbackInvio.innerHTML = `
    <strong>Candidatura inviata con successo!</strong><br>
    Grazie <strong>${candidatura.nome} ${candidatura.cognome}</strong>, abbiamo registrato la tua richiesta per i seguenti percorsi: 
    <em>${listaTour.join(", ")}</em>. Ti contatteremo presto all'indirizzo ${candidatura.email}.
  `;

  // Svuota il modulo
  this.reset();
});

// Avvia la generazione dei contenuti appena la pagina è caricata
document.addEventListener("DOMContentLoaded", inizializzaPagina);
