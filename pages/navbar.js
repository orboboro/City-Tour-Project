document.addEventListener("DOMContentLoaded", function () {
  const contenitoreNavbar = document.getElementById("navbar-comune");

  // 1. Se siamo in una pagina secondaria, inietta la navbar comune
  if (contenitoreNavbar) {
    contenitoreNavbar.innerHTML = `
      <nav class="navbar-hero">
        <a href="../../index.html" class="logo">
          <img src="../../assets/icons/logo_con_sfondo.svg" alt="Logo Sentieri Partenopei">
        </a>
        <div class="nav-links">
          <a href="../../index.html">Homepage</a>
          <a href="../tour/tour.html">I nostri tour</a>
          <a href="../about_us/about-us.html">Chi siamo</a>
          <a href="../social/social.html">Social</a>
          <a href="../recensioni/recensioni.html">Recensioni</a>
          <a href="../lavora_con_noi/lavora-con-noi.html">Lavora con noi</a>
          <button type="button" id="btn-lingua" class="btn-lingua">EN</button>
        </div>
      </nav>
    `;

    // Evidenzia la pagina attiva
    const paginaCorrente = window.location.pathname.split("/").pop();
    contenitoreNavbar.querySelectorAll(".nav-links a").forEach((link) => {
      const hrefLink = link.getAttribute("href");
      if (hrefLink && hrefLink.includes(paginaCorrente) && paginaCorrente !== "") {
        link.classList.add("attivo");
      }
    });
  }

  // 2. Attiva il pulsante traduzione (funziona sia nella Home che nelle pagine secondarie)
  const btnLingua = document.getElementById("btn-lingua");
  if (btnLingua) {
    let linguaAttuale = localStorage.getItem("linguaSentieri") || "it";

    if (linguaAttuale === "en") {
      traduciPagina("en");
      btnLingua.textContent = "IT";
    }

    btnLingua.addEventListener("click", function () {
      linguaAttuale = linguaAttuale === "it" ? "en" : "it";
      localStorage.setItem("linguaSentieri", linguaAttuale);
      btnLingua.textContent = linguaAttuale === "it" ? "EN" : "IT";
      traduciPagina(linguaAttuale);
    });
  }
});

// 3. Dizionario IT -> EN (Home Page + About Us + Lavora con noi)
const mappaTraduzioni = {
  // Navbar e Footer comuni
  "I nostri tour": "Our Tours",
  "Chi siamo": "About Us",
  "I nostri valori": "Our Values",
  "Turismo etico": "Ethical Tourism",
  "Lavora con noi": "Work With Us",
  "Un modo diverso di scoprire Napoli.": "A different way to discover Naples.",
  "Il progetto è gratuito. Le donazioni alle guide sono gradite.": "The project is free. Donations to our guides are appreciated.",
  "© 2026 Sentieri Partenopei - Tutti i diritti riservati.": "© 2026 Sentieri Partenopei - All rights reserved.",

  // Home Page (index.html)
  "Napoli non si visita. Si vive.": "Naples is not just visited. It is lived.",
  "Scopri la città attraverso esperienze autentiche, sostenibili e a contatto con le persone che la abitano.": "Discover the city through authentic, sustainable experiences in contact with the people who live there.",
  "Scopri i nostri tour": "Discover our tours",
  "Siamo una comunità di giovani e studenti dell'Università Federico II di Napoli, uniti dalla volontà di promuovere un modo diverso di vivere e scoprire la città.": "We are a community of young people and students from the Federico II University of Naples, united by the desire to promote a different way of living and discovering the city.",
  "Attraverso tour ed esperienze culturali vogliamo creare un legame tra visitatori, territorio e comunità locale, valorizzando le tradizioni e l'identità napoletana.": "Through tours and cultural experiences, we aim to create a bond between visitors, the territory, and the local community, enhancing Neapolitan traditions and identity.",
  "Il nostro modo di fare turismo": "Our way of doing tourism",
  "Sostenibilità ambientale": "Environmental sustainability",
  "Promuoviamo spostamenti a basso impatto ambientale e valorizziamo le produzioni locali e le esperienze gastronomiche sostenibili.": "We promote low-impact mobility and enhance local productions and sustainable food experiences.",
  "Responsabilità sociale": "Social responsibility",
  "Vogliamo un turismo attento alle persone, alle tradizioni e alle esigenze di chi vive quotidianamente la città.": "We want tourism that is attentive to people, traditions, and the needs of those who live in the city every day.",
  "Accessibilità": "Accessibility",
  "Crediamo che il turismo sostenibile debba essere accessibile a tutti, senza diventare un'esperienza costosa o riservata a pochi.": "We believe that sustainable tourism should be accessible to everyone, without becoming an expensive experience reserved for a few.",
  "Scopri Napoli con noi": "Discover Naples with us",
  "Non semplici visite turistiche, ma occasioni per conoscere la storia, la cultura e le persone che rendono unica Napoli.": "Not simple sightseeing tours, but opportunities to learn about the history, culture, and people that make Naples unique.",
  "← Tutti i tour": "← All tours",
  "Storia e tradizioni": "History and traditions",
  "Immergiti nella storia e nelle tradizioni del patrimonio culturale napoletano.": "Immerse yourself in the history and traditions of Neapolitan cultural heritage.",
  "Napoli e i suoi sapori": "Naples and its flavors",
  "Scopri la cultura gastronomica locale e le produzioni del territorio.": "Discover the local gastronomic culture and regional products.",
  "Alla scoperta della città": "Discovering the city",
  "Esplora Napoli attraverso percorsi e modalità di spostamento sostenibili.": "Explore Naples through sustainable routes and modes of transport.",
  "Contattaci per saperne di più": "Contact us to learn more",
  "Viaggia responsabilmente": "Travel responsibly",
  "Crediamo che visitare una città significhi anche rispettare chi la abita. Ecco perché vogliamo promuovere un turismo più consapevole.": "We believe that visiting a city also means respecting those who live there. That is why we want to promote more conscious tourism.",
  "Scopri i nostri consigli": "Discover our tips",
  "Entra a far parte della nostra comunità": "Join our community",
  "Sei giovane, curioso e vuoi contribuire a un modo diverso di vivere il turismo? Unisciti a noi e diventa parte del cambiamento.": "Are you young, curious, and want to contribute to a different way of experiencing tourism? Join us and become part of the change.",
  "Collabora con noi": "Collaborate with us",

  // Pagina About Us
  "Chi siamo e la nostra Vision": "About Us & Our Vision",
  "Una comunità studentesca dell'Università Federico II che promuove un turismo lento, etico e sostenibile a Napoli.": "A student community from Federico II University promoting slow, ethical, and sustainable tourism in Naples.",
  "La nostra identità": "Our Identity",
  "Siamo una comunità studentesca eterogenea dell'Università degli Studi di Napoli Federico II che ha avviato un progetto di cittadinanza attiva. Organizziamo percorsi culturali sostenibili per far vivere Napoli in modo autentico, lontano dal turismo di massa.": "We are a heterogeneous student community from the University of Naples Federico II that has initiated an active citizenship project. We organize sustainable cultural routes to experience Naples authentically, away from mass tourism.",
  "Il nostro modello etico: Il progetto e la prenotazione sul sito sono completamente gratuiti e accessibili a tutti. A fine tour è gradita una donazione libera per sostenere il lavoro e gli studi delle guide.": "Our ethical model: The project and booking on the website are completely free and accessible to everyone. At the end of the tour, a voluntary donation is appreciated to support the work and studies of the guides.",
  "I 3 pilastri della nostra filosofia": "The 3 Pillars of Our Philosophy",
  "Il nostro intento a lungo termine è trasformare il modo di visitare Napoli agendo su tre fronti concreti.": "Our long-term goal is to transform how people visit Naples by acting on three concrete fronts.",
  "1. Fronte Ecologico": "1. Ecological Front",
  "Promuoviamo esclusivamente tour con mezzi a impatto ambientale nullo o minimo come camminate, kayak, biciclette e monopattini elettrici. Le esperienze gastronomiche valorizzano prodotti a km 0 e integrano la tradizione napoletana con opzioni plant-based.": "We exclusively promote tours with zero or minimal environmental impact means such as walking, kayaking, cycling, and electric scooters. The gastronomic experiences enhance local products and integrate Neapolitan tradition with plant-based options.",
  "2. Fronte Sociale": "2. Social Front",
  "Sosteniamo un turismo lento, attento alle tradizioni e alle persone che abitano i quartieri. Vogliamo che il turista viva la città invece di consumarla, contrastando la gentrificazione e favorendo la convivenza tra visitatori e residenti.": "We support slow tourism, attentive to traditions and the people who live in the neighborhoods. We want tourists to experience the city instead of consuming it, countering gentrification and promoting coexistence between visitors and residents.",
  "3. Fronte dell'Accessibilità": "3. Accessibility Front",
  "La sostenibilità non deve essere costosa, faticosa o riservata a un'élite. Rendiamo i percorsi ecologici e culturali facilmente raggiungibili da chiunque desideri scoprire la vera identità del territorio.": "Sustainability should not be expensive, exhausting, or reserved for an elite. We make ecological and cultural routes easily accessible to anyone wishing to discover the true identity of the territory.",
  "Il nostro impatto socio-ambientale in numeri": "Our Socio-Environmental Impact in Numbers",
  "Dati verificati e aggiornati sull'attività dei nostri percorsi e sui benefici generati per la città di Napoli.": "Verified and updated data on our routes' activity and the benefits generated for the city of Naples.",
  "Calcola il tuo risparmio di CO₂ partecipando a un tour": "Calculate Your CO₂ Savings by Joining a Tour",
  "Seleziona uno dei nostri 5 percorsi per confrontare le emissioni rispetto a un tradizionale bus turistico urbano.": "Select one of our 5 routes to compare emissions against a traditional urban tourist bus.",
  "Calcola impatto": "Calculate Impact",

  // Pagina Lavora con noi
  "Diventa guida dei nostri percorsi a Napoli": "Become a Guide for Our Routes in Naples",
  "Sei uno studente appassionato di arte, storia o cultura urbana? Scopri cosa significa guidare un tour con noi e invia la tua candidatura.": "Are you a student passionate about art, history, or urban culture? Discover what it means to guide a tour with us and submit your application.",
  "I nostri 5 percorsi: scopri il tuo ruolo": "Our 5 Routes: Discover Your Role",
  "Leggi le caratteristiche di ogni itinerario per capire quale si adatta meglio alle tue passioni e alle tue competenze.": "Read the characteristics of each itinerary to understand which one best suits your passions and skills.",
  "Tour Marittimo - Napoli Fuori Grotta": "Maritime Tour - Naples Off the Beaten Path",
   "Pagaiando in silenzio lungo il costone tufaceo di Posillipo (da Spiaggetta delle Monache o Riva Fiorita), guiderai il gruppo verso grotte, peschiere romane e calette inaccessibili da terra." : "Paddling in silence along the tufaceous coast of Posillipo (from Spiaggetta delle Monache or Riva Fiorita), you will guide the group towards caves, Roman fishponds, and coves inaccessible from land.",
   "Competenze utili: Studenti di Biologia Marina e Scienze Ambientali (100% kayak o SUP)." : "Useful skills: Students of Marine Biology and Environmental Sciences (100% kayak or SUP).",
  "Impegno richiesto: 2,5 - 3 ore (30 min di briefing, 1,5 ore di pagaiata, 30-45 min di bagno e citizen science)": "Required commitment: 2.5 - 3 hours (30 min briefing, 1.5 hours of paddling, 30-45 min of swimming and citizen science)",
  "Tour in Bici - Sulla Schiena dei Vulcani": "Bike Tour - On the Back of the Volcanoes",
  "Dalla Stazione di Bagnoli condurrai un giro tra crateri spenti (Astroni e Monte Nuovo), mulattiere e antiche strade romane dei Campi Flegrei, spiegando come funziona un vulcano.": "From Bagnoli Station, you will lead a tour through extinct craters (Astroni and Monte Nuovo), mulattiere, and ancient Roman roads of the Campi Flegrei, explaining how a volcano works.",
  "Competenze utili: Studenti di Geologia e Scienze Naturali (Gravel, MTB o E-bike).": "Useful skills: Students of Geology and Natural Sciences (Gravel, MTB, or E-bike).",
  "Impegno richiesto: 3,5 - 4 ore (2 ore di pedalata su 15-20 km e 1,5-2 ore di soste panoramiche e pausa ristoro all'Averno)": "Required commitment: 3.5 - 4 hours (2 hours of cycling over 15-20 km and 1.5-2 hours of scenic stops and refreshment break at Averno)",
  "Tour per Famiglie - I 414 Gradini delle Meraviglie": "Family Tour - The 414 Steps of Wonders",
  "Da San Martino lungo i 414 gradini della Pedamentina e nel borgo pedonale del Petraio, guiderai un'avventura urbana a misura di bambino tra orti nascosti e cacce al dettaglio.": "From San Martino along the 414 steps of the Pedamentina and in the pedestrian village of Petraio, you will lead an urban adventure tailored for children among hidden gardens and detail hunts.",
  "Competenze utili: Studenti di Pedagogia, Architettura e Beni Culturali (solo a piedi in aree pedonali).": "Useful skills: Students of Pedagogy, Architecture, and Cultural Heritage (on foot only in pedestrian areas).",
  "Impegno richiesto: 2 ore (1 ora di discesa lenta con soste nei giardini e 1 ora di giochi didattici e merenda)": "Required commitment: 2 hours (1 hour of slow descent with stops in the gardens and 1 hour of educational games and snack)",
  "Tour Gastronomico - Il Sapore dei Vicoli": "Food Tour - The Taste of the Alleys",
  "Da Porta San Gennaro guiderai i visitatori lontano dalle pizzerie turistiche, alla scoperta di panifici storici, orti urbani comunitari e botteghe del Rione Sanità e dei Vergini.": "From Porta San Gennaro, you will guide visitors away from tourist pizzerias, discovering historic bakeries, community urban gardens, and shops in the Rione Sanità and Vergini neighborhoods.",
  "Competenze utili: Studenti fuori sede appassionati di cultura gastronomica e consumo antispreco (slow walking tour).": "Useful skills: Off-site students passionate about gastronomic culture and anti-waste consumption (slow walking tour).",
  "Impegno richiesto: 3 ore (1,5 ore di passeggiata tra i vicoli e 1,5 ore di 4-5 micro-tappe di assaggio)": "Required commitment: 3 hours (1.5 hours of walking through the alleys and 1.5 hours of 4-5 micro-tasting stops)",
  "Tour Culturale - Il Gotico Nascosto": "Cultural Tour - The Hidden Gothic",
  "Partendo da Piazza Calenda (Forcella), svelerai chiostri, affreschi trecenteschi (Donnaregina Vecchia, Sant'Eligio) e chiese medievali nascoste nel tessuto popolare senza tecnicismi.": "Starting from Piazza Calenda (Forcella), you will reveal cloisters, 14th-century frescoes (Donnaregina Vecchia, Sant'Eligio), and medieval churches hidden in the popular fabric without technicalities.",
  "Competenze utili: Studenti di Storia dell'Arte e Conservazione dei Beni Culturali (a piedi, impatto zero).": "Useful skills: Students of Art History and Cultural Heritage Conservation (on foot, zero impact).",
  "Impegno richiesto: 2,5 ore (1 ora di spostamenti a piedi e 1,5 ore di visite interne e racconti storici)": "Required commitment: 2.5 hours (1 hour of walking transfers and 1.5 hours of internal visits and historical narratives)",
  "Candidatura spontanea": "Spontaneous Application",
  "Compila i tuoi dati, raccontaci le tue esperienze e seleziona i tour per cui vorresti candidarti.": "Fill in your details, tell us about your experiences, and select the tours you would like to apply for.",
  "1. Dati anagrafici e di studio": "1. Personal & Study Details",
  "nome": "name",
  "cognome": "surname",
  "email": "email",
  "numero di telefono": "phone number",
  "università e corso di studi": "university and course of study",
  "scuola o facoltà freaquentata": "school or faculty attended",
  "2. Preferenza dei tour *": "2. Tour Preferences *",
  "Seleziona uno o più percorsi che saresti disposto a guidare:": "Select one or more routes you would be willing to guide:",
  "Tour Marittimo - Napoli Fuori Grotta": "Maritime Tour - Naples Off the Beaten Path",
  "Tour in Bici - Sulla Schiena dei Vulcani": "Bike Tour - On the Back of the Volcanoes",
  "Tour per Famiglie - I 414 Gradini delle Meraviglie": "Family Tour - The 414 Steps of Wonders",
  "Tour Gastronomico - Il Sapore dei Vicoli": "Food Tour - The Taste of the Alleys",
  "Tour Culturale - Il Gotico Nascosto": "Cultural Tour - The Hidden Gothic",
  "3. Esperienze pregresse e motivazione": "3. Previous Experience & Motivation",
  "Lingue conosciute (oltre all'italiano)": "Languages known (besides Italian)",
  "Esperienze passate, volontariato o passioni *": "Past experiences, volunteering, or passions *",
  "Invia la tua candidatura": "Submit Your Application",
  "Candidati per questo tour": "Apply for this tour",
  "Tour Marittimo": "Maritime Tour",
  "Tour in Bici": "Bike Tour",
  "Tour per Famiglie": "Family Tour",
  "Tour Gastronomico": "Food Tour",
  "Tour Culturale": "Cultural Tour",
  "Raccontaci se hai già fatto da guida, animazione, teatro, volontariato o perché ti piacerebbe partecipare...": "Tell us about your experience as a guide, animator, actor, volunteer, or why you would like to participate...",

  //pagina our_tours
  " i nostri tour" : "our tours" ,
  "Cinque escursioni lente, guidate da studenti universitari, per scoprire Napoli senza fretta.": "Five slow excursions, guided by university students, to discover Naples at a leisurely pace.",
  "Tour Marittimo: napoli fuori rotta": "Maritime Tour: Naples Off Course",
  "Pagaiando in silenzio lungo il costone tufaceo di Posillipo, raggiungi grotte e calette inaccessibili da terra, lontano dalle spiagge affollate. ": "Paddling in silence along the tufaceous coast of Posillipo, you reach caves and coves inaccessible from land, far from the crowded beaches.",
  "Partenza: Spiaggetta delle Monache (Posillipo) o Riva Fiorita": "Departure: Spiaggetta delle Monache (Posillipo) or Riva Fiorita",
   "Guida: Studenti di Biologia Marina e Scienze Ambientali" : "Guides: Students of Marine Biology and Environmental Sciences",
   "check out the program": "check out the program",
  "Tour in Bici": "Bike Tour",
  "Un giro tra crateri spenti, mulattiere e antiche strade romane dei Campi Flegrei, con soste per capire come funziona un vulcano.": "A tour through extinct craters, mulattiere, and ancient Roman roads of the Campi Flegrei, with stops to understand how a volcano works.",
  "Partenza: Stazione di Bagnoli (raggiungibile in metro/treno con la bici)": "Departure: Bagnoli Station (reachable by metro/train with the bike)",
  "Guida: Studenti di Geologia e Scienze Naturali": "Guides: Students of Geology and Natural Sciences",
  "scopri il programma": "check out the program",
  "Tour per Famiglie": "Family Tour : I 414 Steps of Wonders",
  "Solo a piedi": "On Foot Only",
  "Un'avventura urbana a misura di bambino tra scalinate, orti nascosti e il borgo del Petraio, dove le auto non entrano.": "An urban adventure tailored for children, featuring hidden gardens and the neighborhood of Petraio, where cars are not allowed.",
  " Partenza: San Martino / inizio della Pedamentina (Vomero)": "Departure: San Martino / start of the Pedamentina (Vomero)",
  "Guida: Studenti di Pedagogia, Architettura e Beni Culturali": "Guides: Students of Pedagogy, Architecture, and Cultural Heritage",
  "scopri il programma": "check out the program",
  "Tour Gastronomico": "Food Tour : The Taste of the Alleys",
  "Solo a piedi": "On Foot Only",
  "Lontano dalle pizzerie turistiche, scopri panifici storici, orti urbani e botteghe del Rione Sanità e dei Vergini.": "Away from tourist pizzerias, discover historic bakeries, urban gardens, and shops in the Rione Sanità and Vergini neighborhoods.",
  "Partenza: Porta San Gennaro (ingresso al Rione Sanità)": "Departure: Porta San Gennaro (entrance to Rione Sanità)",
  " Guida: Studenti fuori sede appassionati di cultura gastronomica" : "Guides: Off-site students passionate about gastronomic culture",
  "scopri il programma": "check out the program",
  "Tour Culturale": "Cultural Tour : The Hidden Gothic ",
  " A piedi, impatto zero": "On Foot, Zero Impact",
  "Chiostri, affreschi trecenteschi e chiese medievali nascoste nel tessuto popolare della città, raccontati senza tecnicismi.": " Cloisters, 14th-century frescoes, and medieval churches hidden in the popular fabric of the city, narrated without technicalities.",
  "Partenza: Piazza Calenda (Cippo a Forcella)": "Departure: Piazza Calenda (Cippo a Forcella)",
  "Guida: Studenti di Storia dell'Arte e Beni Culturali": "Guides: Students of Art History and Cultural Heritage",
  "scopri il programma": "check out the program",
  "A colpo d'occhio : tempi e ritmi": "At a glance: times and rhythms",
  "Itinerario": "Itinerary",
  "Durata": "Duration",
  "Ritmo consigliato": "Recommended pace",
  " Tour Marittimo": "Maritime Tour",
  "Tour in Bici": "Bike Tour",
  "Tour per Famiglie": "Family Tour",
  "Tour Gastronomico": "Food Tour",
  "Tour Culturale": "Cultural Tour",
  "30 min di briefing, 1,5 ore di pagaiata, 30-45 min di bagno e citizen science" : "30 min briefing, 1.5 hours of paddling, 30-45 min of swimming and citizen science.",
  "dettaglio": "detail",
  "2 ore di pedalata (15-20 km) e 1,5-2 ore di soste panoramiche e pausa ristoro all'Averno." : "2 hours of cycling (15-20 km) and 1.5-2 hours of scenic stops and refreshment break at Averno.",
   "dettaglio": "detail",
  "1 ora di discesa lenta con soste nei giardini e 1 ora di giochi didattici e merenda." : " 1 hour of slow descent with stops in the gardens and 1 hour of educational games and snack.",
   "dettaglio": "detail",
  "1,5 ore di passeggiata tra i vicoli e 1,5 ore di 4-5 micro-tappe di assaggio." : "1.5 hours of walking through the alleys and 1.5 hours of 4-5 micro-tasting stops.",
   "dettaglio" : "detail",
  "1 ora di spostamenti a piedi e 1,5 ore di visite interne e racconti storici." :"1 hour of walking transfers and 1.5 hours of internal visits and historical narratives.",
   " dettaglio " : "detail",
   "Siamo studenti di Biologia Marina, Geologia, Pedagogia, Scienze Gastronomiche e Storia dell'Arte. Ogni quota sostiene i progetti di ricerca giovanile, gli orti urbani e le botteghe dei quartieri che attraversiamo." : "We are students of Marine Biology, Geology, Pedagogy, Gastronomic Sciences, and Art History. Each fee supports youth research projects, urban gardens, and the workshops of the neighborhoods we cross.",
   "Piccoli gruppi (max 10-12 persone) Nessun impatto acustico o ambientale Economia circolare di quartiere": "Small groups (max 10-12 people) No acoustic or environmental impact Neighborhood circular economy",
   "chiedi agli studenti": "ask the students",
  
};

function traduciPagina(lingua) {
  const dizionarioAttivo = lingua === "en"
    ? mappaTraduzioni
    : Object.fromEntries(Object.entries(mappaTraduzioni).map(([it, en]) => [en, it]));

  // 1. Traduce i testi visibili
  const elementiTesto = document.querySelectorAll("a, h1, h2, h3, p, button, label, span");
  elementiTesto.forEach((el) => {
    const testoPulito = el.textContent.replace(/\s+/g, " ").trim();

    if (dizionarioAttivo[testoPulito]) {
      if (el.children.length === 0) {
        el.textContent = dizionarioAttivo[testoPulito];
      } else if (el.tagName === "P" && el.children.length === 1 && el.children[0].tagName === "STRONG") {
        const traduzione = dizionarioAttivo[testoPulito];
        const indiceDuePunti = traduzione.indexOf(":");
        
        if (indiceDuePunti !== -1) {
          const etichetta = traduzione.slice(0, indiceDuePunti + 1);
          const descrizione = traduzione.slice(indiceDuePunti + 1);
          el.innerHTML = `<strong>${etichetta}</strong>${descrizione}`;
        } else {
          el.textContent = traduzione;
        }
      }
    }
  });

  // 2. Traduce i placeholder dei campi del form
  document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((campo) => {
    const phPulito = campo.placeholder.replace(/\s+/g, " ").trim();
    if (dizionarioAttivo[phPulito]) {
      campo.placeholder = dizionarioAttivo[phPulito];
    }
  });
}

