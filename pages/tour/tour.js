// ---------- DATI ----------
// Ogni tour è un oggetto con le sue informazioni.
// "foto" è la lista delle immagini; "programma" sono le fasi del tour.
const tours = [
    {
        numero: "01",
        categorie: ["mare"],
        titolo: "Napoli Fuori Rotta",
        sottotitolo: "Tour Marittimo",
        durata: "2,5 - 3 ore",
        mobilita: "100% Kayak o SUP",
        mobilitaCompleta: "100% kayak o SUP (zero rumore, zero emissioni).",
        guida: "Studenti di Biologia Marina e Scienze Ambientali",
        partenza: "Spiaggetta delle Monache (Posillipo) o Riva Fiorita",
        descrizione: "Pagaiando in silenzio lungo il costone tufaceo di Posillipo, raggiungi grotte e calette inaccessibili da terra, lontano dalle spiagge affollate.",
        ritmo: "30 min di briefing, 1,5 ore di pagaiata, 30-45 min di bagno e citizen science.",
        intro: `Un'escursione a impatto zero guidata da studenti di biologia marina e scienze ambientali, pensata per raggiungere via mare anfratti inaccessibili via terra e lontano dal caos delle spiagge affollate.`,
        luoghi: `Si pagaia in silenzio lungo il costone tufaceo per entrare in grotte marine sconosciute ai più, come la <strong>Grotta dei Tuoni</strong> (chiamata così per il rimbombo delle onde) o le antiche peschiere romane semi-sommerse di <strong>Palazzo Donn'Anna</strong> e <strong>Villa Volpicelli</strong>, fino alle calette intatte della Baia di Trentaremi.`,
        attivita: `Racconti informali sull'ecosistema marino, piccole attività di "citizen science" (riconoscimento delle specie locali e monitoraggio della pulizia delle acque) e condivisione delle leggende popolari legate ai ruderi costieri.`,
        programma: [
            { tempo: "30 min", testo: "Briefing, sicurezza in mare e preparazione" },
            { tempo: "1,5 ore", testo: "Pagaiata lenta verso la Grotta dei Tuoni e le peschiere romane" },
            { tempo: "30-45 min", testo: "Bagno, snorkeling e citizen science a Trentaremi" }
        ],
        foto: ["tour_imgs/Baia_Trentaremi.jpg", "tour_imgs/kayak.jpg", "tour_imgs/Grotta dei tuoni.jpg"]
    },
    {
        numero: "02",
        categorie: ["bici"],
        titolo: "Sulla Schiena dei Vulcani",
        sottotitolo: "Tour in Bici",
        durata: "3,5 - 4 ore",
        mobilita: "Gravel, MTB o E-bike",
        mobilitaCompleta: "Bicicletta (gravel/MTB o pedalata assistita) su ciclabili e sentieri battuti.",
        guida: "Studenti di Geologia e Scienze Naturali",
        partenza: "Stazione di Bagnoli (raggiungibile in metro/treno con la bici)",
        descrizione: "Un giro tra crateri spenti, mulattiere e antiche strade romane dei Campi Flegrei, con soste per capire come funziona un vulcano.",
        ritmo: "2 ore di pedalata (15-20 km) e 1,5-2 ore di soste panoramiche e pausa ristoro all'Averno.",
        intro: `Un itinerario ciclo-naturalistico condotto da studenti di geologia e scienze naturali attraverso mulattiere, crateri spenti e antiche strade romane fuori dalle rotte turistiche classiche.`,
        luoghi: `Si lascia la costa per addentrarsi nei sentieri sterrati che costeggiano il <strong>Cratere degli Astroni</strong>, passando per l'oasi naturalistica di <strong>Monte Nuovo</strong> (il vulcano più giovane d'Europa, spesso ignorato dai circuiti di massa) fino a raggiungere le sponde silenziose e poco frequentate del <strong>Lago d'Averno</strong>, passando per antichi cunicoli e vigneti eroici.`,
        attivita: `Spiegazioni sul campo del fenomeno del bradisismo e della storia vulcanica dell'area flegrea, soste panoramiche lontane dal traffico urbano e approccio dinamico e conviviale.`,
        programma: [
            { tempo: "2 ore", testo: "Pedalata su sentieri e ciclabili, a ritmo turistico" },
            { tempo: "1,5 - 2 ore", testo: "Soste su Astroni e Monte Nuovo, racconti sul bradisismo, ristoro all'Averno" }
        ],
        foto: ["tour_imgs/averno.jpg", "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=900&q=80", "tour_imgs/bosco_astroni.jpg"]
    },
    {
        numero: "03",
        categorie: ["piedi", "famiglie"],
        titolo: "I 414 Gradini delle Meraviglie",
        sottotitolo: "Tour per Famiglie",
        durata: "2 ore",
        mobilita: "Solo a piedi",
        mobilitaCompleta: "Esclusivamente a piedi, in aree pedonali e lontane dallo smog.",
        guida: "Studenti di Pedagogia, Architettura e Beni Culturali",
        partenza: "San Martino / inizio della Pedamentina (Vomero)",
        descrizione: "Un'avventura urbana a misura di bambino tra scalinate, orti nascosti e il borgo del Petraio, dove le auto non entrano.",
        ritmo: "1 ora di discesa lenta con soste nei giardini e 1 ora di giochi didattici e merenda.",
        intro: `Un'avventura urbana a misura di bambino guidata da studenti di pedagogia, architettura e beni culturali, alla scoperta degli angoli verdi silenziosi incastonati tra le colline della città.`,
        luoghi: `Si scende lungo i 414 gradini della <strong>Pedamentina</strong> e ci si addentra nel <strong>Borgo del Petraio</strong>, un labirinto pedonale silenzioso fatto di villette liberty, orti urbani nascosti, pergolati di limoni e scalinate segrete dove le auto non possono entrare e il tempo sembra essersi fermato.`,
        attivita: `Giochi didattici e una "caccia al dettaglio" architettonico e botanico pensata per coinvolgere i bambini, trasformando la passeggiata in una fiaba urbana sulla storia e sulla biodiversità nascosta tra i palazzi.`,
        programma: [
            { tempo: "1 ora", testo: "Discesa lenta lungo i 414 gradini della Pedamentina" },
            { tempo: "1 ora", testo: "Caccia al dettaglio al Petraio, indovinelli e merenda" }
        ],
        foto: ["tour_imgs/pedamentina.jpg", "tour_imgs/petraio.jpg", "tour_imgs/tesoro.jpg"]
    },
    {
        numero: "04",
        categorie: ["piedi", "gastronomia"],
        titolo: "Il Sapore dei Vicoli",
        sottotitolo: "Tour Gastronomico",
        durata: "3 ore",
        mobilita: "Solo a piedi",
        mobilitaCompleta: "Interamente a piedi (slow walking tour).",
        guida: "Studenti fuori sede appassionati di cultura gastronomica",
        partenza: "Porta San Gennaro (ingresso al Rione Sanità)",
        descrizione: "Lontano dalle pizzerie turistiche, scopri panifici storici, orti urbani e botteghe del Rione Sanità e dei Vergini.",
        ritmo: "1,5 ore di passeggiata tra i vicoli e 1,5 ore di 4-5 micro-tappe di assaggio.",
        intro: `Un percorso a piedi ideato da studenti fuori sede e locali appassionati di cultura gastronomica, lontano dalle pizzerie turistiche del centro, per scoprire i presidi del cibo vero e sostenibile nei quartieri più autentici.`,
        luoghi: `Ci si inoltra nei vicoli interni del <strong>Rione Sanità</strong> e dei <strong>Vergini</strong>, visitando piccoli panifici storici a conduzione familiare che usano grani antichi campani, orti urbani comunitari ricavati in ex cortili abbandonati, e storiche botteghe di quartiere dove si tramandano ricette povere e antispreco della tradizione contadina.`,
        attivita: `Un itinerario low-cost e autentico ("da studenti per tutti") che mette in contatto diretto i visitatori con gli artigiani del quartiere, promuovendo il consumo consapevole, zero sprechi e il sostegno all'economia circolare e sociale del rione.`,
        programma: [
            { tempo: "1,5 ore", testo: "Passeggiata tra vicoli, orti comunitari e botteghe" },
            { tempo: "1,5 ore", testo: "4-5 assaggi antispreco e chiacchiere con fornai e artigiani" }
        ],
        foto: ["https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80", "tour_imgs/street_food.jpg", "tour_imgs/mercato.jpg"]
    },
    {
        numero: "05",
        categorie: ["piedi", "cultura"],
        titolo: "Il Gotico Nascosto",
        sottotitolo: "Tour Culturale",
        durata: "2,5 ore",
        mobilita: "A piedi, impatto zero",
        mobilitaCompleta: "A piedi a impatto zero nei vicoli del centro antico.",
        guida: "Studenti di Storia dell'Arte e Conservazione dei Beni Culturali",
        partenza: "Piazza Calenda (Cippo a Forcella)",
        descrizione: "Chiostri, affreschi trecenteschi e chiese medievali nascoste nel tessuto popolare della città, raccontati senza tecnicismi.",
        ritmo: "1 ora di spostamenti a piedi e 1,5 ore di visite interne e racconti storici.",
        intro: `Un itinerario storico-artistico curato da studenti di storia dell'arte e conservazione dei beni culturali, dedicato ai tesori medievali spesso chiusi, poco segnalati o nascosti nel tessuto popolare della città.`,
        luoghi: `Oltre alle grandi basiliche note, il percorso svela gioielli gotici e medievali inaspettati: i chiostri silenziosi e gli affreschi trecenteschi di <strong>Santa Maria Donnaregina Vecchia</strong>, i resti gotici nascosti della <strong>Chiesa di San Pietro ad Aram</strong>, l'arco e i cortili interni di <strong>Sant'Eligio Maggiore</strong>, fino alle piccole cappelle gentilizie medievali incastonate tra i bassi di Forcella e del Lavinaio.`,
        attivita: `Narrazione fresca, appassionata e priva di tecnicismi accademici noiosi, con focus su aneddoti storici poco conosciuti, simbolismi medievali e progetti di recupero portati avanti dai giovani del territorio.`,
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

// ---------- CARD ----------
function mostraTour(filtro) {
    const griglia = document.getElementById("tours-grid");
    let html = "";

    for (let i = 0; i < tours.length; i++) {
        const t = tours[i];
        // Salta i tour che non appartengono al filtro scelto
        if (filtro && filtro !== "tutti" && !t.categorie.includes(filtro)) continue;
        html += `
            <article class="card">
                <div class="card-foto">
                    <img src="${t.foto[0]}" alt="${t.titolo}">
                    <span class="card-durata">⏱ ${t.durata}</span>
                </div>
                <div class="card-testo">
                    <h3>${t.titolo}</h3>
                    <p class="sottotitolo">${t.sottotitolo}</p>

                    <div class="info-card nascosto" id="info-${i}">
                        <span class="mobilita">🌿 ${t.mobilita}</span>
                        <p>${t.descrizione}</p>
                        <div class="dettagli">
                            <p><strong>📍 Partenza:</strong> ${t.partenza}</p>
                            <p><strong>🎓 Guida:</strong> ${t.guida}</p>
                        </div>
                        <button class="bottone-link" onclick="apriModale(${i})">Vedi il programma completo →</button>
                    </div>

                    <div class="azioni">
                        <button class="bottone" onclick="toggleInfo(${i}, this)" aria-expanded="false">Scopri il programma</button>
                        <button class="bottone" onclick="apriPrenotazione('${t.titolo}')">Prenota</button>
                    </div>
                </div>
            </article>`;
    }
    griglia.innerHTML = html;
    
    if (localStorage.getItem("linguaSentieri") === "en" && typeof traduciPagina === "function") {
    traduciPagina("en");
    }

}

// Mostra/nasconde le informazioni dentro la card
function toggleInfo(i, bottone) {
    const box = document.getElementById("info-" + i);
    const nascosto = box.classList.toggle("nascosto");
    bottone.textContent = nascosto ? "Scopri il programma" : "Nascondi il programma";
    bottone.setAttribute("aria-expanded", !nascosto);
}

// ---------- FILTRI ----------
function filtra(categoria, bottone) {
    mostraTour(categoria);
    const tutti = document.querySelectorAll(".filtro");
    for (let k = 0; k < tutti.length; k++) {
        tutti[k].classList.remove("attivo");
        tutti[k].setAttribute("aria-pressed", "false");
    }
    bottone.classList.add("attivo");
    bottone.setAttribute("aria-pressed", "true");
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
                <td>${t.ritmo}</td>
                <td><button class="bottone bottone-piccolo" onclick="apriModale(${i})">Dettagli</button></td>
            </tr>`;
    }
    corpo.innerHTML = html;

    if (localStorage.getItem("linguaSentieri") === "en" && typeof traduciPagina === "function") {
    traduciPagina("en");
    }
}

// ---------- FINESTRA (MODALE) ----------
function apriModale(i) {
    const t = tours[i];
    tourAperto = i;
    fotoAperta = 0;

    document.getElementById("modal-badge").textContent = t.durata + " • " + t.mobilita;
    document.getElementById("modal-title").textContent = t.titolo + " (" + t.sottotitolo + ")";
    document.getElementById("modal-guide").textContent = "Guidato da: " + t.guida;
    document.getElementById("modal-intro").textContent = t.intro;
    document.getElementById("modal-luoghi").innerHTML = t.luoghi;
    document.getElementById("modal-attivita").textContent = t.attivita;
    document.getElementById("modal-start").textContent = t.partenza;
    document.getElementById("modal-mobility").textContent = t.mobilitaCompleta;

    let fasi = "";
    for (let k = 0; k < t.programma.length; k++) {
        fasi += `<li><strong>${t.programma[k].tempo}</strong>${t.programma[k].testo}</li>`;
    }
    document.getElementById("modal-timeline").innerHTML = fasi;

    mostraFoto();
    document.getElementById("tour-modal").classList.remove("nascosto");
    document.body.style.overflow = "hidden";

    if (localStorage.getItem("linguaSentieri") === "en" && typeof traduciPagina === "function") {
    traduciPagina("en");
    }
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
