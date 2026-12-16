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
      if (typeof caricaStatistiche === "function") caricaStatistiche();
      if (typeof calcolaImpattoTour === "function") calcolaImpattoTour();
      if (typeof aggiornaPaginaRecensioni === "function") aggiornaPaginaRecensioni();

    });

  }
});

// 3. Dizionario IT -> EN (Home Page + About Us + Lavora con noi)
const mappaTraduzioni = {
  // Navbar e Footer comuni
  "I nostri tour": "Our Tours",
  "Chi siamo": "About Us",
  "Social": "Social",
  "Recensioni": "Reviews",
  "Lavora con noi": "Work With Us",
  "Un modo diverso di scoprire Napoli.": "A different way to discover Naples.",
  "Il progetto è gratuito. Le donazioni alle guide sono gradite.": "The project is free. Donations to our guides are appreciated.",
  "© 2026 Sentieri Partenopei - Tutti i diritti riservati.": "© 2026 Sentieri Partenopei - All rights reserved.",

  // Home Page (index.html)
  "Napoli non si visita. Si vive.": "Naples is not just visited. It is lived.",
  "Scopri di più su di noi": "Learn more about us",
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

  // Trasporti dei tour
  "📍 Partenza:": "📍 Departure:",
  "🎓 Guida:": "🎓 Guide:",
  "Percorsi a piedi, in bici o a pagaia": "Routes on foot, by bike or by paddle",
  "Punto di partenza": "Meeting point",
  "Trasporto e preparazione": "Transport and preparation",
  "Il consumo si riferisce ai mezzi usati durante il percorso guidato. Il viaggio per raggiungere il punto di partenza è escluso.": "Energy use covers the transport used on the guided tour. Travel to the meeting point is excluded.",
  "Kayak o SUP a pagaia": "Kayak or stand-up paddleboard",
  "Bicicletta": "Bicycle",
  "A piedi": "On foot",
  "La comunità studentesca mette a disposizione sia la bicicletta sia l’e-bike.": "The student community provides both bicycles and e-bikes.",
  "Stazione di Bagnoli (raggiungibile in metro o in treno)": "Bagnoli Station (accessible by metro or train)",
  "Consumo energetico": "Energy use",
  "Nessun consumo di carburante o elettricità": "No fuel or electricity use",
  "Consumo elettrico da rilevare (Wh per persona per tour)": "Electricity use to be measured (Wh per person per tour)",
  "Abbigliamento consigliato": "Recommended clothing",
  "Abbigliamento adatto a bagnarsi e un ricambio asciutto.": "Clothes you can get wet and a dry change of clothes.",
  "Scarpe chiuse e abbigliamento comodo per pedalare sui sentieri.": "Closed-toe shoes and comfortable clothes for cycling on trails.",
  "Scarpe con buona aderenza per i 414 gradini in discesa.": "Shoes with good grip for descending the 414 steps.",
  "Scarpe comode per passeggiare tra le tappe.": "Comfortable shoes for walking between stops.",
  "Scarpe comode per la passeggiata e le visite.": "Comfortable shoes for the walk and site visits.",

  // Pagina Turismo etico
  "Consigli per un turismo etico": "Tips for ethical tourism",
  "Scopri Napoli rispettando chi la abita, le sue tradizioni e i suoi luoghi. Parti da queste abitudini, prima di prenotare e durante il tour.": "Explore Naples while respecting its residents, traditions and places. Start with these habits when booking and during your tour.",
  "Durante il tour": "During the tour",
  "Nei vicoli lascia liberi ingressi e passaggi, mantieni basso il volume della voce e chiedi il permesso prima di fotografare le persone.": "In narrow streets, keep doorways and walkways clear, speak quietly and ask permission before photographing people.",
  "Nelle chiese e nei siti storici segui le indicazioni su abbigliamento, fotografie e accesso. Chiedi alla guida di raccontarti il significato delle usanze locali.": "In churches and historic sites, follow guidance on clothing, photography and access. Ask your guide about the meaning behind local customs.",
  "Porta una borraccia, riempila dove l'acqua è potabile e raccogli i tuoi rifiuti. Nelle aree verdi e costiere resta sui percorsi consentiti e lascia intatto ciò che trovi.": "Bring a refillable bottle, refill it where the water is safe to drink and take your litter with you. In parks and coastal areas, stay on permitted paths and leave what you find as it is.",
  "Spostamenti sostenibili": "Getting around sustainably",
  "Raggiungi il punto di ritrovo a piedi o con i mezzi pubblici. Verifica prima di partire orari, coincidenze e opzioni accessibili.": "Walk or take public transport to the meeting point. Before you set off, check timetables, connections and accessible options.",
  "Per i tragitti in bici, scegli piste ciclabili o strade a bassa percorrenza. Se lungo il percorso ci sono scalinate o salite, valuta un collegamento in funicolare.": "When cycling, use bike lanes or quieter streets. If your route includes stairways or steep climbs, see whether you can take a funicular.",
  "Raggruppa le tappe vicine nella stessa giornata e prenditi il tempo per esplorare il quartiere a piedi.": "Plan nearby stops for the same day and take time to explore the neighborhood on foot.",
  "Dove dormire e quali servizi scegliere": "Where to stay and which services to choose",
  "Scegli una struttura ricettiva autorizzata, ben collegata ai mezzi pubblici. Prima di prenotare, chiedi quali misure adotta per ridurre i consumi di acqua ed energia e gestire i rifiuti.": "Choose licensed accommodation with good public transport links. Before booking, ask how it reduces water and energy use and manages waste.",
  "Acquista da botteghe e artigiani del quartiere. Nei ristoranti e nei mercati chiedi quali prodotti sono locali e di stagione.": "Buy from neighborhood shops and artisans. At restaurants and markets, ask which products are local and in season.",
  "Per le visite guidate, scegli realtà del territorio che organizzano piccoli gruppi e spiegano come collaborano con chi vive e lavora nel quartiere.": "For guided visits, choose local operators that run small groups and explain how they work with people who live and work in the neighborhood.",
  "Torna alla homepage": "Back to the homepage",

  // === TRADUZIONI COMPLETE PAGINA ABOUT US ===
  "Chi siamo e la nostra Vision": "About Us & Our Vision",
  "Una comunità studentesca dell'Università Federico II che promuove un turismo lento, etico e sostenibile a Napoli.": "A student community from Federico II University promoting slow, ethical, and sustainable tourism in Naples.",
  "La nostra identità": "Our Identity",
  "Siamo una comunità studentesca eterogenea dell'Università degli Studi di Napoli Federico II che ha avviato un progetto di cittadinanza attiva. Organizziamo percorsi culturali sostenibili per far vivere Napoli in modo autentico, lontano dal turismo di massa.": "We are a diverse student community from the University of Naples Federico II running an active citizenship project. We organize sustainable cultural routes to let visitors experience Naples authentically, away from mass tourism.",
  "Il nostro modello etico: Il progetto e la prenotazione sul sito sono completamente gratuiti e accessibili a tutti. A fine tour è gradita una donazione libera per sostenere il lavoro e gli studi delle guide.": "Our ethical model: The project and website bookings are completely free and accessible to everyone. At the end of the tour, a free donation is appreciated to support our student guides.",

  "I 3 pilastri della nostra filosofia": "The 3 Pillars of Our Philosophy",
  "Il nostro intento a lungo termine è trasformare il modo di visitare Napoli agendo su tre fronti concreti.": "Our long-term goal is to transform how people visit Naples by acting on three concrete fronts.",
  "1. Fronte Ecologico": "1. Ecological Front",
  "Promuoviamo esclusivamente tour con mezzi a impatto ambientale nullo o minimo come camminate, kayak, biciclette e monopattini elettrici. Le esperienze gastronomiche valorizzano prodotti a km 0 e integrano la tradizione napoletana con opzioni plant-based.": "We exclusively promote zero or low-impact tours such as walking, kayaking, bicycles, and e-scooters. Food experiences highlight local zero-km products and blend Neapolitan tradition with plant-based options.",
  "2. Fronte Sociale": "2. Social Front",
  "Sosteniamo un turismo lento, attento alle tradizioni e alle persone che abitano i quartieri. Vogliamo che il turista viva la città invece di consumarla, contrastando la gentrificazione e favorendo la convivenza tra visitatori e residenti.": "We support slow tourism attentive to traditions and local residents. We want tourists to live the city rather than consume it, fighting gentrification and fostering coexistence.",
  "3. Fronte dell'Accessibilità": "3. Accessibility Front",
  "La sostenibilità non deve essere costosa, faticosa o riservata a un'élite. Rendiamo i percorsi ecologici e culturali facilmente raggiungibili da chiunque desideri scoprire la vera identità del territorio.": "Sustainability should not be expensive, exhausting, or reserved for an elite. We make ecological and cultural routes easily accessible to anyone wishing to discover the territory's true identity.",

  "Il nostro impatto socio-ambientale in numeri": "Our Socio-Environmental Impact in Numbers",
  "Dati verificati e aggiornati sull'attività dei nostri percorsi e sui benefici generati per la città di Napoli.": "Verified and updated data on our routes' activity and the benefits generated for the city of Naples.",
  "Percorsi a impatto zero": "Zero-impact routes",
  "920 km a piedi nei vicoli, 410 km in bici nei Campi Flegrei e 150 km in kayak a Posillipo.": "920 km on foot in the alleys, 410 km by bike in Campi Flegrei, and 150 km by kayak in Posillipo.",
  "CO₂ risparmiata": "CO₂ saved",
  "Emissioni evitate sostituendo pullman turistici e mezzi motorizzati con mobilità dolce.": "Emissions avoided by replacing tourist buses and motorized vehicles with soft mobility.",
  "18 botteghe": "18 local shops",
  "Realtà locali sostenute": "Local businesses supported",
  "Panifici storici, orti urbani comunitari e artigiani del Rione Sanità e Forcella coinvolti.": "Historic bakeries, community urban gardens, and artisans from Rione Sanità and Forcella involved.",
  "Cibo a km 0 e plant-based": "Zero-km & plant-based food",
  "Percentuale di degustazioni realizzate con prodotti campani stagionali e a basso impatto.": "Percentage of tastings made with seasonal, low-impact Campanian products.",

  "Calcola il tuo risparmio di CO₂ partecipando a un tour": "Calculate Your CO₂ Savings by Joining a Tour",
  "Seleziona uno dei nostri 5 percorsi per confrontare le emissioni rispetto a un tradizionale bus turistico urbano.": "Select one of our 5 routes to compare emissions against a traditional urban sightseeing bus.",
  "1. Tour Marittimo - Napoli Fuori Rotta (6 km in kayak/SUP)": "1. Maritime Tour - Off-the-Beaten-Path Naples (6 km by kayak/SUP)",
  "2. Tour in Bici - Sulla Schiena dei Vulcani (18 km in bici)": "2. Bike Tour - On the Back of Volcanoes (18 km by bike)",
  "3. Tour per Famiglie - I 414 Gradini delle Meraviglie (3,5 km a piedi)": "3. Family Tour - The 414 Steps of Wonders (3.5 km on foot)",
  "4. Tour Gastronomico - Il Sapore dei Vicoli (4 km a piedi)": "4. Food Tour - The Taste of the Alleys (4 km on foot)",
  "5. Tour Culturale - Il Gotico Nascosto (4,5 km a piedi)": "5. Cultural Tour - Hidden Gothic (4.5 km on foot)",
  "Calcola impatto": "Calculate Impact",


  // Pagina Lavora con noi
  "Diventa guida dei nostri percorsi a Napoli": "Become a Guide for Our Routes in Naples",
  "Sei uno studente appassionato di arte, storia o cultura urbana? Scopri cosa significa guidare un tour con noi e invia la tua candidatura.": "Are you a student passionate about art, history, or urban culture? Discover what it means to guide a tour with us and submit your application.",
  "I nostri 5 percorsi: scopri il tuo ruolo": "Our 5 Routes: Discover Your Role",
  "Leggi le caratteristiche di ogni itinerario per capire quale si adatta meglio alle tue passioni e alle tue competenze.": "Read the characteristics of each itinerary to understand which one best suits your passions and skills.",
  "Tour Marittimo - Napoli Fuori Grotta": "Maritime Tour - Naples Off the Beaten Path",
  "Pagaiando in silenzio lungo il costone tufaceo di Posillipo (da Spiaggetta delle Monache o Riva Fiorita), guiderai il gruppo verso grotte, peschiere romane e calette inaccessibili da terra.": "Paddling in silence along the tufaceous coast of Posillipo (from Spiaggetta delle Monache or Riva Fiorita), you will guide the group towards caves, Roman fishponds, and coves inaccessible from land.",
  "Competenze utili: Studenti di Biologia Marina e Scienze Ambientali (100% kayak o SUP).": "Useful skills: Students of Marine Biology and Environmental Sciences (100% kayak or SUP).",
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

  // === PAGINA I NOSTRI TOUR ===
  "Scopri il programma": "Discover the program",
  "Prenota": "Book now",
  "Dettagli": "Details",

  // Tour 01: Marittimo
  "Tour Marittimo": "Maritime Tour",
  "Napoli Fuori Rotta": "Off-the-Beaten-Path Naples",
  "2,5 - 3 ore": "2.5 - 3 hours",
  "⏱ 2,5 - 3 ore": "⏱ 2.5 - 3 hours",
  "100% Kayak o SUP": "100% Kayak or SUP",
  "🌿 100% Kayak o SUP": "🌿 100% Kayak or SUP",
  "100% kayak o SUP (zero rumore, zero emissioni).": "100% kayak or SUP (zero noise, zero emissions).",
  "Studenti di Biologia Marina e Scienze Ambientali": "Marine Biology & Environmental Science Students",
  "Spiaggetta delle Monache (Posillipo) o Riva Fiorita": "Spiaggetta delle Monache (Posillipo) or Riva Fiorita",
  "Pagaiando in silenzio lungo il costone tufaceo di Posillipo, raggiungi grotte e calette inaccessibili da terra, lontano dalle spiagge affollate.": "Paddling silently along the tuff ridge of Posillipo, reach caves and coves inaccessible by land, far from crowded beaches.",
  "30 min di briefing, 1,5 ore di pagaiata, 30-45 min di bagno e citizen science.": "30 min briefing, 1.5 hours paddling, 30-45 min swimming and citizen science.",
  "Briefing, sicurezza in mare e preparazione": "Briefing, sea safety, and preparation",
  "Pagaiata lenta verso la Grotta dei Tuoni e le peschiere romane": "Slow paddle toward the Grotta dei Tuoni and Roman fishponds",
  "Bagno, snorkeling e citizen science a Trentaremi": "Swimming, snorkeling, and citizen science at Trentaremi",

  // Tour 02: Bici
  "Tour in Bici": "Bike Tour",
  "Sulla Schiena dei Vulcani": "On the Back of Volcanoes",
  "3,5 - 4 ore": "3.5 - 4 hours",
  "⏱ 3,5 - 4 ore": "⏱ 3.5 - 4 hours",
  "Gravel, MTB o E-bike": "Gravel, MTB, or E-bike",
  "🌿 Gravel, MTB o E-bike": "🌿 Gravel, MTB, or E-bike",
  "Bicicletta (gravel/MTB o pedalata assistita) su ciclabili e sentieri battuti.": "Bicycle (gravel/MTB or pedal-assist) on bike paths and beaten trails.",
  "Studenti di Geologia e Scienze Naturali": "Geology & Natural Science Students",
  "Stazione di Bagnoli (raggiungibile in metro/treno con la bici)": "Bagnoli Station (accessible by metro/train with your bike)",
  "Un giro tra crateri spenti, mulattiere e antiche strade romane dei Campi Flegrei, con soste per capire come funziona un vulcano.": "A ride through extinct craters, mule tracks, and ancient Roman roads of Campi Flegrei, with stops to understand how a volcano works.",
  "2 ore di pedalata (15-20 km) e 1,5-2 ore di soste panoramiche e pausa ristoro all'Averno.": "2 hours cycling (15-20 km) and 1.5-2 hours of scenic stops and refreshment break at Lake Averno.",
  "Pedalata su sentieri e ciclabili, a ritmo turistico": "Cycling on trails and bike paths at a tourist pace",
  "Soste su Astroni e Monte Nuovo, racconti sul bradisismo, ristoro all'Averno": "Stops at Astroni and Monte Nuovo, stories on bradyseism, refreshment at Lake Averno",

  // Tour 03: Famiglie
  "Tour per Famiglie": "Family Tour",
  "I 414 Gradini delle Meraviglie": "The 414 Steps of Wonders",
  "2 ore": "2 hours",
  "⏱ 2 ore": "⏱ 2 hours",
  "Solo a piedi": "Walking only",
  "🌿 Solo a piedi": "🌿 Walking only",
  "Esclusivamente a piedi, in aree pedonali e lontane dallo smog.": "Exclusively on foot, in pedestrian areas away from smog.",
  "Studenti di Pedagogia, Architettura e Beni Culturali": "Pedagogy, Architecture & Cultural Heritage Students",
  "San Martino / inizio della Pedamentina (Vomero)": "San Martino / start of the Pedamentina (Vomero)",
  "Un'avventura urbana a misura di bambino tra scalinate, orti nascosti e il borgo del Petraio, dove le auto non entrano.": "A child-friendly urban adventure among stairways, hidden vegetable gardens, and the Petraio village, where cars cannot enter.",
  "1 ora di discesa lenta con soste nei giardini e 1 ora di giochi didattici e merenda.": "1 hour of slow descent with garden stops and 1 hour of educational games and snack break.",
  "Discesa lenta lungo i 414 gradini della Pedamentina": "Slow descent along the 414 steps of the Pedamentina",
  "Caccia al dettaglio al Petraio, indovinelli e merenda": "Detail treasure hunt in Petraio, riddles, and snack break",

  // Tour 04: Gastronomico
  "Tour Gastronomico": "Food Tour",
  "Il Sapore dei Vicoli": "The Taste of the Alleys",
  "3 ore": "3 hours",
  "⏱ 3 ore": "⏱ 3 hours",
  "Interamente a piedi (slow walking tour).": "Entirely on foot (slow walking tour).",
  "Studenti fuori sede appassionati di cultura gastronomica": "Out-of-town students passionate about food culture",
  "Porta San Gennaro (ingresso al Rione Sanità)": "Porta San Gennaro (entrance to Rione Sanità)",
  "Lontano dalle pizzerie turistiche, scopri panifici storici, orti urbani e botteghe del Rione Sanità e dei Vergini.": "Far from tourist pizzerias, discover historic bakeries, urban gardens, and local shops in Rione Sanità and Vergini.",
  "1,5 ore di passeggiata tra i vicoli e 1,5 ore di 4-5 micro-tappe di assaggio.": "1.5 hours walking through the alleys and 1.5 hours of 4-5 tasting micro-stops.",
  "Passeggiata tra vicoli, orti comunitari e botteghe": "Walk through alleys, community gardens, and local shops",
  "4-5 assaggi antispreco e chiacchiere con fornai e artigiani": "4-5 anti-waste tastings and chats with bakers and artisans",

  // Tour 05: Culturale
  "Tour Culturale": "Cultural Tour",
  "Il Gotico Nascosto": "Hidden Gothic",
  "2,5 ore": "2.5 hours",
  "⏱ 2,5 ore": "⏱ 2.5 hours",
  "A piedi, impatto zero": "On foot, zero impact",
  "🌿 A piedi, impatto zero": "🌿 On foot, zero impact",
  "A piedi a impatto zero nei vicoli del centro antico.": "Zero-impact walking through the alleys of the historic center.",
  "Studenti di Storia dell'Arte e Conservazione dei Beni Culturali": "Art History & Cultural Heritage Conservation Students",
  "Piazza Calenda (Cippo a Forcella)": "Piazza Calenda (Cippo a Forcella)",
  "Chiostri, affreschi trecenteschi e chiese medievali nascoste nel tessuto popolare della città, raccontati senza tecnicismi.": "Cloisters, 14th-century frescoes, and medieval churches hidden in the city's popular fabric, told without academic jargon.",
  "1 ora di spostamenti a piedi e 1,5 ore di visite interne e racconti storici.": "1 hour walking between sites and 1.5 hours of indoor visits and historical stories.",
  "A piedi tra Forcella, il Lavinaio e i Decumani": "Walking between Forcella, Lavinaio, and the Decumani",
  "Visite a Donnaregina Vecchia, Sant'Eligio e ai chiostri": "Visits to Donnaregina Vecchia, Sant'Eligio, and the cloisters",

  // Etichette dettaglio card
  "📍 Partenza: Spiaggetta delle Monache (Posillipo) o Riva Fiorita": "📍 Departure: Spiaggetta delle Monache (Posillipo) or Riva Fiorita",
  "🎓 Guida: Studenti di Biologia Marina e Scienze Ambientali": "🎓 Guide: Marine Biology & Environmental Science Students",
  "📍 Partenza: Stazione di Bagnoli (raggiungibile in metro/treno con la bici)": "📍 Departure: Bagnoli Station (accessible by metro/train with your bike)",
  "🎓 Guida: Studenti di Geologia e Scienze Naturali": "🎓 Guide: Geology & Natural Science Students",
  "📍 Partenza: San Martino / inizio della Pedamentina (Vomero)": "📍 Departure: San Martino / start of the Pedamentina (Vomero)",
  "🎓 Guida: Studenti di Pedagogia, Architettura e Beni Culturali": "🎓 Guide: Pedagogy, Architecture & Cultural Heritage Students",
  "📍 Partenza: Porta San Gennaro (ingresso al Rione Sanità)": "📍 Departure: Porta San Gennaro (entrance to Rione Sanità)",
  "🎓 Guida: Studenti fuori sede appassionati di cultura gastronomica": "🎓 Guide: Out-of-town students passionate about food culture",
  "📍 Partenza: Piazza Calenda (Cippo a Forcella)": "📍 Departure: Piazza Calenda (Cippo a Forcella)",
  "🎓 Guida: Studenti di Storia dell'Arte e Conservazione dei Beni Culturali": "🎓 Guide: Art History & Cultural Heritage Conservation Students",

  // === TESTI HTML PAGINA TOUR (tour.html) ===
  "Cinque escursioni lente, guidate da studenti universitari, per scoprire Napoli senza fretta.": "Five slow excursions, led by university students, to discover Naples without rushing.",

  // Hero, filtri e testi aggiunti alla pagina tour
  "Scopri Napoli senza fretta": "Discover Naples without rushing",
  "Escursioni lente e a impatto zero, guidate da studenti universitari.": "Slow, zero-impact excursions led by university students.",
  "Cinque escursioni lente, guidate da studenti universitari, per scoprire Napoli in ogni sua sfumatura.": "Five slow excursions, led by university students, to discover Naples in all its shades.",
  "Tutti": "All tours",
  "🌊 Mare": "🌊 Sea",
  "🚲 Bici": "🚲 Bike",
  "🥾 A piedi": "🥾 On foot",
  "👨‍👩‍👧 Famiglie": "👨‍👩‍👧 Families",
  "🍝 Gastronomia": "🍝 Food",
  "🏛 Cultura": "🏛 Culture",
  "Vedi il programma completo →": "See the full program →",
  "Nascondi il programma": "Hide the program",
  "01. Napoli Fuori Rotta": "01. Off-the-Beaten-Path Naples",
  "02. Sulla Schiena dei Vulcani": "02. On the Back of Volcanoes",
  "03. I 414 Gradini delle Meraviglie": "03. The 414 Steps of Wonders",
  "04. Il Sapore dei Vicoli": "04. The Taste of the Alleys",
  "05. Il Gotico Nascosto": "05. Hidden Gothic",
  "I luoghi nascosti": "Hidden places",
  "Attività": "Activities",
  "Guidato da:": "Guided by:",
  "1,5 ore": "1.5 hours",
  "1,5 - 2 ore": "1.5 - 2 hours",
  "1 ora": "1 hour",

  // Form di prenotazione
  "Nome": "First Name",
  "Cognome": "Last Name",
  "Lingua del tour": "Tour language",
  "-- Scegli una lingua --": "-- Choose a language --",
  "Italiano": "Italian",
  "Inglese": "English",
  "Francese": "French",
  "Tedesco": "German",
  "Spagnolo": "Spanish",
  "Portoghese": "Portuguese",
  "Giapponese": "Japanese",
  "Cinese": "Chinese",
  "Numero di posti (max 5)": "Number of seats (max 5)",
  "Offerta libera (€)": "Free donation (€)",
  "Conferma prenotazione": "Confirm booking",
  "Annulla": "Cancel",

  // Tabella riassuntiva
  "A colpo d'occhio: tempi e ritmi": "At a glance: times and paces",
  "Itinerario": "Itinerary",
  "Durata": "Duration",
  "Ritmo consigliato": "Recommended pace",

  // Manifesto e Footer
  "Perché scegliere un tour gestito da studenti?": "Why choose a tour run by students?",
  "Siamo studenti di Biologia Marina, Geologia, Pedagogia, Scienze Gastronomiche e Storia dell'Arte. Ogni quota sostiene i progetti di ricerca giovanile, gli orti urbani e le botteghe dei quartieri che attraversiamo.": "We are students of Marine Biology, Geology, Pedagogy, Gastronomic Sciences, and Art History. Every contribution supports youth research projects, urban gardens, and local shops in the neighborhoods we cross.",
  "Piccoli gruppi (max 10-12 persone)": "Small groups (max 10-12 people)",
  "Nessun impatto acustico o ambientale": "No noise or environmental impact",
  "Economia circolare di quartiere": "Neighborhood circular economy",
  "Chiedi agli studenti": "Ask the students",
  "Progetto universitario di turismo lento e a impatto zero a Napoli e nei Campi Flegrei.": "University project of slow, zero-impact tourism in Naples and the Phlegraean Fields.",
  "© 2026 Sentieri Partenopei - Student Eco-Tours": "© 2026 Sentieri Partenopei - Student Eco-Tours",

  // Finestra Modale
  "Programma": "Program",
  "Partenza": "Departure",
  "Mobilità": "Mobility",

  // === PAGINA SOCIAL & INSTAGRAM ===
  "IL NOSTRO UNICO CANALE SOCIAL": "OUR ONLY SOCIAL CHANNEL",
  "Sentieri Partenopei su Instagram": "Sentieri Partenopei on Instagram",
  "Cammina la città, incontra chi la vive.": "Walk the city, meet those who live it.",
  "La community dei tour sostenibili guidati dagli studenti universitari di Napoli. Raccontiamo percorsi a impatto zero, luoghi nascosti, botteghe e storie autentiche dei quartieri.": "The community of sustainable tours led by university students in Naples. We share zero-impact routes, hidden spots, local shops, and authentic neighborhood stories.",
  "Seguici su Instagram e scopri Napoli insieme a noi!": "Follow us on Instagram and discover Naples with us!",

  "POST, REEL E STORIES": "POSTS, REELS & STORIES",
  "Scopri i nostri Tour su Instagram! 📸": "Discover our Tours on Instagram! 📸",
  "Resta sempre aggiornato sulle nostre avventure! Attraverso post, Reel e Stories ti portiamo alla scoperta dei luoghi più autentici di Napoli, tra cultura, natura e sostenibilità. Seguici su Instagram per non perdere i nostri prossimi tour!": "Stay updated on our adventures! Through posts, Reels, and Stories, we take you to discover the most authentic places in Naples, blending culture, nature, and sustainability. Follow us on Instagram so you don't miss our next tours!",
  "Visualizza il post su Instagram": "View post on Instagram",

  // Post 1
  "1. Pagaiando nel silenzio verso la Grotta dei Tuoni": "1. Paddling in silence toward Grotta dei Tuoni",
  "Un'alba in kayak partita da Riva Fiorita insieme ai ragazzi di biologia marina, lontano dal caos delle spiagge affollate.": "A sunrise kayak trip starting from Riva Fiorita with our marine biology students, far from the chaos of crowded beaches.",
  "Luogo: Costone tufaceo di Posillipo, antiche peschiere romane di Palazzo Donn'Anna e Baia di Trentaremi.": "Location: Tuff ridge of Posillipo, ancient Roman fishponds of Palazzo Donn'Anna, and Bay of Trentaremi.",
  "Cosa abbiamo scoperto: Il rimbombo delle onde nella Grotta dei Tuoni e il monitoraggio partecipativo della pulizia delle acque.": "What we discovered: The echo of the waves inside Grotta dei Tuoni and participatory water cleanliness monitoring.",
  "Impatto ambientale: 100% kayak, zero rumore, 0g di CO₂ emessi.": "Environmental impact: 100% kayak, zero noise, 0g of CO₂ emitted.",

  // Post 2
  "2. Tra crateri spenti e vigneti eroici nei Campi Flegrei": "2. Among extinct craters and heroic vineyards in Campi Flegrei",
  "Dalla stazione di Bagnoli fino alle sponde silenziose del Lago d'Averno insieme ai nostri studenti di geologia.": "From Bagnoli station to the quiet shores of Lake Averno together with our geology students.",
  "Luogo: Sentieri sterrati lungo il Cratere degli Astroni e l'oasi naturalistica di Monte Nuovo (il vulcano più giovane d'Europa).": "Location: Dirt trails along the Astroni Crater and the Monte Nuovo nature oasis (Europe's youngest volcano).",
  "Cosa abbiamo scoperto: I segreti del bradisismo spiegati sul campo e gli antichi cunicoli romani immersi nella natura.": "What we discovered: The secrets of bradyseism explained on site and ancient Roman tunnels immersed in nature.",
  "Impatto ambientale: 18 km in bicicletta a ritmo lento su percorsi ciclabili.": "Environmental impact: 18 km cycling at a slow pace along bike paths.",

  // Post 3
  "3. Il sapore autentico dei vicoli tra Rione Sanità e Vergini": "3. The authentic taste of the alleys between Rione Sanità and Vergini",
  "Un percorso \"da studenti per tutti\" lontano dalle solite pizzerie turistiche, alla scoperta del cibo vero e antispreco.": "A \"by students for everyone\" route away from the usual tourist pizzerias, discovering real and anti-waste food.",
  "Luogo: Da Porta San Gennaro ai vicoli interni del Rione Sanità, tra orti urbani comunitari e forni storici.": "Location: From Porta San Gennaro to the inner alleys of Rione Sanità, among community urban gardens and historic bakeries.",
  "Cosa abbiamo scoperto: I panifici a conduzione familiare che usano ancora grani antichi campani e le ricette della tradizione contadina.": "What we discovered: Family-run bakeries still using ancient Campanian grains and traditional peasant recipes.",
  "Impatto sociale: Sostegno diretto all'economia circolare e agli artigiani del quartiere.": "Social impact: Direct support for the circular economy and neighborhood artisans.",

  // Post 4
  "4. Gioielli gotici nascosti e scalinate segrete tra i palazzi": "4. Hidden Gothic gems and secret stairways among the buildings",
  "Dagli affreschi trecenteschi di Forcella ai 414 gradini della Pedamentina fino al Borgo del Petraio.": "From the 14th-century frescoes of Forcella to the 414 steps of the Pedamentina up to Borgo del Petraio.",
  "Luogo: Santa Maria Donnaregina Vecchia, cortili di Sant'Eligio Maggiore e i pergolati di limoni del Petraio.": "Location: Santa Maria Donnaregina Vecchia, courtyards of Sant'Eligio Maggiore, and the lemon pergolas of Petraio.",
  "Cosa abbiamo scoperto: Simbolismi medievali raccontati senza tecnicismi noiosi e cacce al dettaglio botanico per i più piccoli.": "What we discovered: Medieval symbolism told without boring jargon and botanical detail treasure hunts for kids.",
  "Impatto ambientale: Esclusivamente a piedi in aree pedonali lontane dallo smog.": "Environmental impact: Exclusively on foot in pedestrian areas away from smog.",

  // Intestazione Eco-Challenges
  "PARTECIPA E CONDIVIDI": "JOIN & SHARE",
  "Le nostre Eco-Challenges 🌱": "Our Eco-Challenges 🌱",
  "Due iniziative per vivere Napoli con più cura, raccontando ogni gesto attraverso le Stories e gli hashtag della community.": "Two initiatives to experience Naples with more care, sharing every gesture through Stories and community hashtags.",
  "Passi Sostenibili 👣🌿": "Sustainable Steps 👣🌿",
  "Cammina e Pedala a Impatto Zero": "Walk and Ride with Zero Impact",
  "Quanto conosci davvero Napoli? Esplora la città a piedi o in bicicletta, scopri angoli nascosti, fotografa dettagli artistici, botanici o architettonici e condividi la tua esperienza con la nostra community!": "How well do you really know Naples? Explore the city on foot or by bike, discover hidden corners, photograph artistic, botanical, or architectural details, and share your experience with our community!",
  "Obiettivo": "Goal",
  "Almeno 5 km a piedi oppure un itinerario in bicicletta, valorizzando il turismo lento e sostenibile.": "At least 5 km on foot or a cycling itinerary, promoting slow and sustainable tourism.",
  "Partecipa": "Join",
  "Pubblica una Story, tagga @sentieripartenopei e usa #PassiSostenibiliNapoli.": "Post a Story, tag @sentieripartenopei, and use #PassiSostenibiliNapoli.",
  "Premio proposto: borraccia sostenibile e sconto sul prossimo tour, subordinati alla conferma del regolamento.": "Proposed prize: sustainable water bottle and a discount on your next tour, subject to rules confirmation.",

  "Plastic-Free Posillipo 🌊♻️": "Plastic-Free Posillipo 🌊♻️",
  "Un piccolo gesto per un mare più pulito": "A small gesture for a cleaner sea",
  "Il mare di Napoli è un patrimonio da proteggere! Partecipa alla nostra Eco-Challenge e contribuisci alla pulizia della costa di Posillipo attraverso piccoli gesti concreti, da condividere con tutta la community.": "The sea of Naples is a heritage to protect! Join our Eco-Challenge and help clean the Posillipo coast through small concrete actions to share with the whole community.",
  "Raccogli piccoli rifiuti ordinari in un tratto di costa accessibile e sicuro, usando guanti e sacchetti e senza maneggiare materiali pericolosi.": "Collect small ordinary litter along an accessible and safe stretch of coast, using gloves and bags without handling hazardous materials.",
  "Condividi una fotografia, tagga @sentieripartenopei e usa #MarePulitoPartenope.": "Share a photo, tag @sentieripartenopei, and use #MarePulitoPartenope.",
  "Premio proposto: escursione gratuita in kayak alla Baia di Trentaremi, subordinata alla conferma del regolamento.": "Proposed prize: free kayak excursion to the Bay of Trentaremi, subject to rules confirmation.",

  // === GALLERIA COMMUNITY ===
  "SCATTI ILLUSTRATIVI DEL PROGETTO": "PROJECT ILLUSTRATIVE SHOTS",
  "La nostra Community 💚": "Our Community 💚",
  "Ogni tour è molto più di una semplice passeggiata: è un'occasione per incontrarsi, condividere nuove esperienze e scoprire Napoli insieme. La nostra community cresce attraverso i sorrisi, le fotografie e i ricordi di chi sceglie di esplorare la città con noi!": "Every tour is much more than a simple walk: it's an opportunity to meet, share new experiences, and discover Naples together. Our community grows through the smiles, photos, and memories of those who choose to explore the city with us!",
  "Un mare di sorrisi e nuove amicizie! 🛶🌊": "A sea of smiles and new friendships! 🛶🌊",
  "Tra vicoli, storie e nuove scoperte. 🏛️💚": "Among alleys, stories, and new discoveries. 🏛️💚",
  "Nuovi amici, sapori autentici e tante risate. 🍕✨": "New friends, authentic flavors, and lots of laughter. 🍕✨",
  "Le esplorazioni più belle sono quelle che si condividono.": "The best explorations are the ones you share.",
  "Ogni dettaglio può diventare una storia.": "Every detail can become a story.",
  "Una vista, mille prospettive.": "One view, a thousand perspectives.",
  "Anche tu fai parte della nostra storia! 📸": "You are part of our story too! 📸",
  "Condividi i momenti più belli delle tue esplorazioni, tagga @sentieripartenopei nelle tue Stories e potresti vedere la tua foto ricondivisa nella nostra community!": "Share the best moments of your explorations, tag @sentieripartenopei in your Stories, and you might see your photo reshared in our community!",
  "Entra nella Community su Instagram": "Join the Community on Instagram",

  // === COMING SOON ===
  "IN PREPARAZIONE": "IN PREPARATION",
  "Coming Soon... 👀✨": "Coming Soon... 👀✨",
  "Le nostre avventure non finiscono qui! Stiamo preparando nuovi contenuti, nuove esperienze e tante sorprese per la community. Seguici su Instagram per scoprire cosa arriverà prossimamente!": "Our adventures don't end here! We are preparing new content, new experiences, and many surprises for the community. Follow us on Instagram to find out what's coming next!",
  "Prossimamente": "Coming soon",
  "Risultati delle Eco-Challenges 🏆": "Eco-Challenges Results 🏆",
  "Chi saranno i protagonisti delle nostre sfide sostenibili? Presto condivideremo risultati, fotografie e iniziative più belle della community!": "Who will be the stars of our sustainable challenges? Soon we will share results, photos, and the best initiatives from the community!",
  "In preparazione": "In preparation",
  "Le voci di Napoli 🎤": "The Voices of Naples 🎤",
  "Stiamo preparando nuovi Reel e interviste dedicati a fornai, artigiani, custodi delle tradizioni e storie dei quartieri napoletani.": "We are preparing new Reels and interviews dedicated to bakers, artisans, guardians of traditions, and stories from Neapolitan neighborhoods.",
  "Novità in arrivo": "News coming soon",
  "Nuovi Tour in arrivo 🗺️": "New Tours Coming Soon 🗺️",
  "Nuovi itinerari, luoghi nascosti ed esperienze tutte da vivere: continua a seguirci per scoprire le prossime avventure.": "New itineraries, hidden places, and experiences waiting to be lived: keep following us to discover the next adventures.",
  "Non perderti le prossime novità! 💚": "Don't miss the upcoming news! 💚",
  "Seguici su Instagram per conoscere in anteprima i nuovi tour, scoprire i risultati delle challenge e restare parte della nostra community.": "Follow us on Instagram to get a sneak peek at new tours, discover challenge results, and stay part of our community.",
  "Seguici su Instagram": "Follow us on Instagram",
  "Scopri la Challenge su Instagram": "Discover the Challenge on Instagram",
  "Seguici su Instagram e scopri Napoli insieme a noi!": "Follow us on Instagram and discover Naples with us!",
  "Visualizza il post su Instagram": "View post on Instagram",

  // === PAGINA RECENSIONI (recensioni.html) ===
  "Cosa dicono di noi": "What people say about us",
  "Le esperienze dei viaggiatori che hanno scoperto Napoli con i nostri tour.": "The experiences of travelers who discovered Naples with our tours.",
  "Le recensioni migliori": "Top reviews",
  "Cerca tra tutte le recensioni": "Search through all reviews",

  // Pulsanti filtro
  "Tutte": "All",
  "Migliori (4-5 ★)": "Best (4-5 ★)",
  "Peggiori (1-2 ★)": "Worst (1-2 ★)",
  "Con foto": "With photos",

  // Form lascia una recensione
  "Lascia la tua recensione": "Leave your review",
  "Tour che hai fatto": "Tour you took",
  "-- Scegli un tour --": "-- Choose a tour --",
  "Voto": "Rating",
  "-- Scegli un voto --": "-- Choose a rating --",
  "La tua recensione": "Your review",
  "Foto (facoltative)": "Photos (optional)",
  "Invia recensione": "Submit review",

  // === TESTI DELLE 8 RECENSIONI (recensioni.js) ===
  "Un'esperienza indimenticabile! La guida ci ha portati in friggitorie e pizzerie che da soli non avremmo mai trovato. Ogni assaggio era accompagnato da storie e curiosità sulla tradizione napoletana. Consigliatissimo a chi vuole mangiare davvero come un napoletano.": "An unforgettable experience! The guide took us to fry shops and pizzerias we would never have found on our own. Every tasting was accompanied by stories and curiosities about Neapolitan tradition. Highly recommended for anyone who wants to eat truly like a Neapolitan.",
  "Giornata splendida lungo la costa. Il panorama sul Vesuvio dal mare è mozzafiato e l'equipaggio è stato gentilissimo e preparato. Ottima organizzazione dall'inizio alla fine.": "Wonderful day along the coast. The view of Vesuvius from the sea is breathtaking and the crew was super kind and knowledgeable. Great organization from start to finish.",
  "La nostra guida conosceva ogni angolo del centro storico. Abbiamo visitato chiese, cortili nascosti e botteghe artigiane, con spiegazioni chiare e appassionate. Il tour migliore del nostro viaggio in Italia.": "Our guide knew every corner of the historic center. We visited churches, hidden courtyards, and artisan workshops, with clear and passionate explanations. The best tour of our trip to Italy.",
  "Bel modo di scoprire la città, con tappe ben scelte. Unica pecca: qualche tratto di traffico intenso, ma la guida è stata sempre attenta alla sicurezza.": "Nice way to discover the city, with well-chosen stops. Only flaw: a few stretches of heavy traffic, but the guide was always attentive to safety.",
  "I nostri bambini si sono divertiti moltissimo grazie ai giochi e alle storie raccontate lungo il percorso. Il ritmo era adatto a tutti. Avremmo gradito qualche pausa in più.": "Our kids had so much fun thanks to the games and stories told along the way. The pace was suitable for everyone. We would have appreciated a few more breaks.",
  "Il cibo era buono ma il gruppo era troppo numeroso e si faceva fatica a sentire la guida. Alcune tappe erano molto affollate e abbiamo aspettato a lungo.": "The food was good, but the group was too large and it was hard to hear the guide. Some stops were very crowded and we waited a long time.",
  "La partenza è stata ritardata di quasi un'ora a causa del meteo e non siamo stati avvisati in tempo. Mi aspettavo una comunicazione migliore.": "Departure was delayed by almost an hour due to the weather and we were not notified in time. I expected better communication.",
  "Esperienza nella media. Le biciclette erano in buono stato, ma il percorso mi è sembrato un po' ripetitivo.": "Average experience. The bikes were in good condition, but the route seemed a bit repetitive.",
  "Nessuna recensione trovata per questo filtro.": "No reviews found for this filter.",


  "Nessuna recensione trovata per questo filtro.": "No reviews found for this filter.",

  // Footer
  "© 2026 - Tour guidati a Napoli": "© 2026 - Guided tours in Naples",


};

function traduciPagina(lingua) {
  const dizionarioAttivo = lingua === "en"
    ? mappaTraduzioni
    : Object.fromEntries(Object.entries(mappaTraduzioni).map(([it, en]) => [en, it]));

  // 1. Cerca tutti gli elementi e traduce i singoli nodi di testo (preservando icone, <span> e <strong>)
  const elementi = document.querySelectorAll("a, h1, h2, h3, h4, h5, p, div, button, label, span, td, th, em, li, option, strong, figcaption, dt, dd");

  elementi.forEach((el) => {
    // Controlla se l'elemento intero (es. paragrafi con <strong>) corrisponde a una chiave del dizionario
    const testoIntero = el.textContent.replace(/\s+/g, " ").trim();
    if (dizionarioAttivo[testoIntero]) {
      if (el.children.length === 0) {
        el.textContent = dizionarioAttivo[testoIntero];
        return;
      } else if ((el.tagName === "P" || el.tagName === "LI" || el.tagName === "DIV") && el.children.length === 1 && el.children[0].tagName === "STRONG") {
        const traduzione = dizionarioAttivo[testoIntero];
        const indiceDuePunti = traduzione.indexOf(":");
        if (indiceDuePunti !== -1) {
          el.innerHTML = `<strong>${traduzione.slice(0, indiceDuePunti + 1)}</strong>${traduzione.slice(indiceDuePunti + 1)}`;
        } else {
          el.innerHTML = traduzione.replace("University of Naples Federico II", "<strong>University of Naples Federico II</strong>")
            .replace("Università degli Studi di Napoli Federico II", "<strong>Università degli Studi di Napoli Federico II</strong>");
        }
        return;
      }


    }

    // Altrimenti scansiona solo i pezzi di testo puro dentro l'elemento (lasciando intatti gli <span> con icone come ◎ o ↗)
    el.childNodes.forEach((nodo) => {
      if (nodo.nodeType === Node.TEXT_NODE) {
        const testoNodo = nodo.nodeValue.replace(/\s+/g, " ").trim();
        if (dizionarioAttivo[testoNodo]) {
          nodo.nodeValue = " " + dizionarioAttivo[testoNodo] + " ";
        }
      }
    });
  });

  // 2. Traduce i placeholder dei campi del form
  document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((campo) => {
    const phPulito = campo.placeholder.replace(/\s+/g, " ").trim();
    if (dizionarioAttivo[phPulito]) {
      campo.placeholder = dizionarioAttivo[phPulito];
    }
  });

  document.dispatchEvent(new CustomEvent("sentieri:language-change", { detail: lingua }));
}

// Rimpicciolisce la navbar e il logo della Home Page gradualmente allo scroll
window.addEventListener("scroll", function () {
  const headerHome = document.querySelector("body > header");
  if (!headerHome) return;

  const navHome = headerHome.querySelector("nav");
  const logoImg = headerHome.querySelector(".logo img");
  if (!navHome || !logoImg) return;

  // Distanza di scorrimento entro cui avviene la riduzione completa (es. 250px)
  const maxScroll = 250;
  // Calcola una percentuale progressiva da 0 (in cima) a 1 (oltre 250px)
  const progresso = Math.min(window.scrollY / maxScroll, 1);

  // Calcola i valori intermedi:
  // Larghezza logo: da 250px a 130px
  const nuovaLarghezza = 250 - (120 * progresso);
  // Padding verticale nav: da 15px a 6px
  const nuovoPadding = 15 - (9 * progresso);
  // Altezza minima nav: da 80px a 55px
  const nuovaAltezzaMin = 80 - (25 * progresso);

  logoImg.style.width = `${nuovaLarghezza}px`;
  navHome.style.paddingTop = `${nuovoPadding}px`;
  navHome.style.paddingBottom = `${nuovoPadding}px`;
  navHome.style.minHeight = `${nuovaAltezzaMin}px`;

  if (progresso > 0.1) {
    headerHome.style.boxShadow = "0 4px 14px rgba(0, 0, 0, 0.2)";
  } else {
    headerHome.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.08)";
  }
});
