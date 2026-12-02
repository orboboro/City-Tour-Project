// ---------- DATI ----------
// Ogni tour è un oggetto con le sue informazioni.
// "foto" è la lista delle immagini; "programma" sono le fasi del tour.
const nessunConsumo = "Nessun consumo di carburante o elettricità";
const abbigliamentoBici = "Scarpe chiuse e abbigliamento comodo per pedalare sui sentieri.";

const tours = [
    {
        numero: "01",
        titolo: "Tour Marittimo",
        sottotitolo: "Napoli Fuori Rotta",
        durata: "2,5 - 3 ore",
        trasporti: [
            {
                mezzo: "Kayak o SUP a pagaia",
                consumo: nessunConsumo,
                abbigliamento: "Abbigliamento adatto a bagnarsi e un ricambio asciutto."
            }
        ],
        guida: "Studenti di Biologia Marina e Scienze Ambientali",
        partenza: "Spiaggetta delle Monache (Posillipo) o Riva Fiorita",
        descrizione: "Pagaiando in silenzio lungo il costone tufaceo di Posillipo, raggiungi grotte e calette inaccessibili da terra, lontano dalle spiagge affollate.",
        ritmo: "30 min di briefing, 1,5 ore di pagaiata, 30-45 min di bagno e citizen science.",
        programma: [
            { tempo: "30 min", testo: "Briefing, sicurezza in mare e preparazione" },
            { tempo: "1,5 ore", testo: "Pagaiata lenta verso la Grotta dei Tuoni e le peschiere romane" },
            { tempo: "30-45 min", testo: "Bagno, snorkeling e citizen science a Trentaremi" }
        ],
        foto: ["tour_imgs/Baia_Trentaremi.jpg", "tour_imgs/kayak.jpg", "tour_imgs/Grotta dei tuoni.jpg"]
    },
    {
        numero: "02",
        titolo: "Tour in Bici",
        sottotitolo: "Sulla Schiena dei Vulcani",
        durata: "3,5 - 4 ore",
        trasporti: [
            {
                mezzo: "Bicicletta",
                consumo: nessunConsumo,
                abbigliamento: abbigliamentoBici
            },
            {
                mezzo: "E-bike",
                consumo: "Consumo elettrico da rilevare (Wh per persona per tour)",
                abbigliamento: abbigliamentoBici
            }
        ],
        fornituraTrasporto: "La comunità studentesca mette a disposizione sia la bicicletta sia l’e-bike.",
        guida: "Studenti di Geologia e Scienze Naturali",
        partenza: "Stazione di Bagnoli (raggiungibile in metro o in treno)",
        descrizione: "Un giro tra crateri spenti, mulattiere e antiche strade romane dei Campi Flegrei, con soste per capire come funziona un vulcano.",
        ritmo: "2 ore di pedalata (15-20 km) e 1,5-2 ore di soste panoramiche e pausa ristoro all'Averno.",
        programma: [
            { tempo: "2 ore", testo: "Pedalata su sentieri e ciclabili, a ritmo turistico" },
            { tempo: "1,5 - 2 ore", testo: "Soste su Astroni e Monte Nuovo, racconti sul bradisismo, ristoro all'Averno" }
        ],
        foto: ["tour_imgs/averno.jpg", "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=900&q=80", "tour_imgs/bosco_astroni.jpg"]
    },
    {
        numero: "03",
        titolo: "Tour per Famiglie",
        sottotitolo: "I 414 Gradini delle Meraviglie",
        durata: "2 ore",
        trasporti: [
            {
                mezzo: "A piedi",
                consumo: nessunConsumo,
                abbigliamento: "Scarpe con buona aderenza per i 414 gradini in discesa."
            }
        ],
        guida: "Studenti di Pedagogia, Architettura e Beni Culturali",
        partenza: "San Martino / inizio della Pedamentina (Vomero)",
        descrizione: "Un'avventura urbana a misura di bambino tra scalinate, orti nascosti e il borgo del Petraio, dove le auto non entrano.",
        ritmo: "1 ora di discesa lenta con soste nei giardini e 1 ora di giochi didattici e merenda.",
        programma: [
            { tempo: "1 ora", testo: "Discesa lenta lungo i 414 gradini della Pedamentina" },
            { tempo: "1 ora", testo: "Caccia al dettaglio al Petraio, indovinelli e merenda" }
        ],
        foto: ["tour_imgs/pedamentina.jpg", "tour_imgs/petraio.jpg", "tour_imgs/tesoro.jpg"]
    },
    {
        numero: "04",
        titolo: "Tour Gastronomico",
        sottotitolo: "Il Sapore dei Vicoli",
        durata: "3 ore",
        trasporti: [
            {
                mezzo: "A piedi",
                consumo: nessunConsumo,
                abbigliamento: "Scarpe comode per passeggiare tra le tappe."
            }
        ],
        guida: "Studenti fuori sede appassionati di cultura gastronomica",
        partenza: "Porta San Gennaro (ingresso al Rione Sanità)",
        descrizione: "Lontano dalle pizzerie turistiche, scopri panifici storici, orti urbani e botteghe del Rione Sanità e dei Vergini.",
        ritmo: "1,5 ore di passeggiata tra i vicoli e 1,5 ore di 4-5 micro-tappe di assaggio.",
        programma: [
            { tempo: "1,5 ore", testo: "Passeggiata tra vicoli, orti comunitari e botteghe" },
            { tempo: "1,5 ore", testo: "4-5 assaggi antispreco e chiacchiere con fornai e artigiani" }
        ],
        foto: ["https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80", "tour_imgs/street_food.jpg", "tour_imgs/mercato.jpg"]
    },
    {
        numero: "05",
        titolo: "Tour Culturale",
        sottotitolo: "Il Gotico Nascosto",
        durata: "2,5 ore",
        trasporti: [
            {
                mezzo: "A piedi",
                consumo: nessunConsumo,
                abbigliamento: "Scarpe comode per la passeggiata e le visite."
            }
        ],
        guida: "Studenti di Storia dell'Arte e Conservazione dei Beni Culturali",
        partenza: "Piazza Calenda (Cippo a Forcella)",
        descrizione: "Chiostri, affreschi trecenteschi e chiese medievali nascoste nel tessuto popolare della città, raccontati senza tecnicismi.",
        ritmo: "1 ora di spostamenti a piedi e 1,5 ore di visite interne e racconti storici.",
        programma: [
            { tempo: "1 ora", testo: "A piedi tra Forcella, il Lavinaio e i Decumani" },
            { tempo: "1,5 ore", testo: "Visite a Donnaregina Vecchia, Sant'Eligio e ai chiostri" }
        ],
        foto: ["tour_imgs/Santa_Maria_Donnaregina.jpg", "tour_imgs/affreschi.jpg", "tour_imgs/Santeligio.jpg"]
    }
];

// Variabili per ricordare cosa sta mostrando la finestra
let tourAperto = 0;
let fotoAperta = 0;

function riepilogoMezzi(tour) {
    return tour.trasporti.map(opzione => opzione.mezzo).join(" / ");
}

// ---------- CARD ----------
function mostraTour() {
    const griglia = document.getElementById("tours-grid");
    let html = "";

    for (let i = 0; i < tours.length; i++) {
        const t = tours[i];
        html += `
            <article class="card">
                <div class="card-foto">
                    <img src="${t.foto[0]}" alt="${t.titolo}">
                    <span class="card-durata">⏱ ${t.durata}</span>
                </div>
                <div class="card-testo">
                    <h3>${t.titolo}: <em>${t.sottotitolo}</em></h3>
                    <span class="mobilita">${riepilogoMezzi(t)}</span>
                    ${t.fornituraTrasporto ? `<p class="piccolo">${t.fornituraTrasporto}</p>` : ""}
                    <p>${t.descrizione}</p>
                    <div class="dettagli">
                        <p><strong>📍 Partenza:</strong> ${t.partenza}</p>
                        <p><strong>🎓 Guida:</strong> ${t.guida}</p>
                    </div>
                    <button class="bottone" onclick="apriModale(${i})">Scopri il programma</button>
                </div>
            </article>`;
    }
    griglia.innerHTML = html;
}

// ---------- TABELLA ----------
function mostraTabella() {
    const corpo = document.getElementById("comparison-tbody");
    let html = "";

    for (let i = 0; i < tours.length; i++) {
        const t = tours[i];
        html += `
            <tr>
                <td><strong>${t.numero}. ${t.titolo}</strong></td>
                <td>⏱ ${t.durata}</td>
                <td>${riepilogoMezzi(t)}</td>
                <td>${t.ritmo}</td>
                <td><button class="bottone bottone-piccolo" onclick="apriModale(${i})">Dettagli</button></td>
            </tr>`;
    }
    corpo.innerHTML = html;
}

// ---------- FINESTRA (MODALE) ----------
function apriModale(i) {
    const t = tours[i];
    tourAperto = i;
    fotoAperta = 0;

    document.getElementById("modal-badge").textContent = t.durata + " • " + riepilogoMezzi(t);
    document.getElementById("modal-title").textContent = t.titolo + " (" + t.sottotitolo + ")";
    document.getElementById("modal-guide").textContent = "Guidato da: " + t.guida;
    document.getElementById("modal-start").textContent = t.partenza;
    const fornitura = document.getElementById("modal-transport-provider");
    fornitura.textContent = t.fornituraTrasporto ?? "";
    fornitura.hidden = !t.fornituraTrasporto;
    document.getElementById("modal-transport").innerHTML = t.trasporti.map(opzione => `
        <li>
            <h5>${opzione.mezzo}</h5>
            <dl>
                <dt>Consumo energetico</dt>
                <dd>${opzione.consumo}</dd>
                <dt>Abbigliamento consigliato</dt>
                <dd>${opzione.abbigliamento}</dd>
            </dl>
        </li>
    `).join("");

    let fasi = "";
    for (let k = 0; k < t.programma.length; k++) {
        fasi += `<li><strong>${t.programma[k].tempo}</strong>${t.programma[k].testo}</li>`;
    }
    document.getElementById("modal-timeline").innerHTML = fasi;

    mostraFoto();
    document.getElementById("tour-modal").classList.remove("nascosto");
    document.body.style.overflow = "hidden";
}

function chiudiModale() {
    document.getElementById("tour-modal").classList.add("nascosto");
    document.body.style.overflow = "";
}

function mostraFoto() {
    const t = tours[tourAperto];
    const img = document.getElementById("modal-img");
    img.src = t.foto[fotoAperta];
    img.alt = t.titolo + " - foto " + (fotoAperta + 1);
}

// direzione: 1 = avanti, -1 = indietro
function cambiaFoto(direzione) {
    const totale = tours[tourAperto].foto.length;
    fotoAperta = (fotoAperta + direzione + totale) % totale;
    mostraFoto();
}

// ---------- AVVIO ----------
mostraTour();
mostraTabella();

// Tasto Esc chiude la finestra, frecce cambiano foto
document.addEventListener("keydown", function (e) {
    const aperta = !document.getElementById("tour-modal").classList.contains("nascosto");
    if (!aperta) return;
    if (e.key === "Escape") chiudiModale();
    if (e.key === "ArrowRight") cambiaFoto(1);
    if (e.key === "ArrowLeft") cambiaFoto(-1);
});
