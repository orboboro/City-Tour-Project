// 1. Dati verificati sull'impatto socio-ambientale del progetto
const statisticheImpatto = [
  {
    valore: "1.480 km",
    titolo: "Percorsi a impatto zero",
    dettaglio: "920 km a piedi nei vicoli, 410 km in bici nei Campi Flegrei e 150 km in kayak a Posillipo."
  },
  {
    valore: "310 kg",
    titolo: "CO₂ risparmiata",
    dettaglio: "Emissioni evitate sostituendo pullman turistici e mezzi motorizzati con mobilità dolce."
  },
  {
    valore: "18 botteghe",
    titolo: "Realtà locali sostenute",
    dettaglio: "Panifici storici, orti urbani comunitari e artigiani del Rione Sanità e Forcella coinvolti."
  },
  {
    valore: "85%",
    titolo: "Cibo a km 0 e plant-based",
    dettaglio: "Percentuale di degustazioni realizzate con prodotti campani stagionali e a basso impatto."
  }
];

// 2. Dati dei 5 tour per il calcolatore interattivo (media bus turistico: ~0.21 kg CO2/km per passeggero)
const datiCalcolatore = [
  {
    nome: "Tour Marittimo - Napoli Fuori Rotta",
    km: 6,
    mezzo: "100% Kayak / SUP",
    azioneSociale: "Attività di citizen science, tutela delle calette di Trentaremi e zero rumore lungo il costone di Posillipo."
  },
  {
    nome: "Tour in Bici - Sulla Schiena dei Vulcani",
    km: 18,
    mezzo: "Gravel, MTB o E-bike",
    azioneSociale: "Divulgazione scientifica sul bradisismo e valorizzazione dei sentieri naturali tra Astroni, Monte Nuovo e Lago d'Averno."
  },
  {
    nome: "Tour per Famiglie - I 414 Gradini delle Meraviglie",
    km: 3.5,
    mezzo: "Solo a piedi",
    azioneSociale: "Educazione ambientale per bambini tra gli orti urbani nascosti e le aree pedonali del Petraio."
  },
  {
    nome: "Tour Gastronomico - Il Sapore dei Vicoli",
    km: 4,
    mezzo: "Solo a piedi (slow walking)",
    azioneSociale: "Assaggi antispreco e sostegno diretto a panifici storici, orti comunitari e artigiani del Rione Sanità e dei Vergini."
  },
  {
    nome: "Tour Culturale - Il Gotico Nascosto",
    km: 4.5,
    mezzo: "A piedi a impatto zero",
    azioneSociale: "Riscoperta del patrimonio medievale popolare tra Forcella, il Lavinaio, Donnaregina Vecchia e Sant'Eligio."
  }
];


// 3. Stampa le card delle statistiche al caricamento della pagina
function caricaStatistiche() {
  const griglia = document.getElementById("griglia-statistiche");
  if (!griglia) return;
  griglia.innerHTML = "";

  const isInglese = localStorage.getItem("linguaSentieri") === "en";

  const statsEn = [
    {
      valore: "1,480 km",
      titolo: "Zero-impact routes",
      dettaglio: "920 km on foot in the alleys, 410 km by bike in Campi Flegrei, and 150 km by kayak in Posillipo."
    },
    {
      valore: "310 kg",
      titolo: "CO₂ saved",
      dettaglio: "Emissions avoided by replacing tourist buses and motorized vehicles with soft mobility."
    },
    {
      valore: "18 local shops",
      titolo: "Local businesses supported",
      dettaglio: "Historic bakeries, community urban gardens, and artisans from Rione Sanità and Forcella involved."
    },
    {
      valore: "85%",
      titolo: "Zero-km & plant-based food",
      dettaglio: "Percentage of tastings made with seasonal, low-impact Campanian products."
    }
  ];

  const listaDaUsare = isInglese ? statsEn : statisticheImpatto;

  listaDaUsare.forEach((stat) => {
    const card = document.createElement("div");
    card.className = "card-stat";
    card.innerHTML = `
      <span class="numero-stat">${stat.valore}</span>
      <span class="titolo-stat">${stat.titolo}</span>
      <p class="dettaglio-stat">${stat.dettaglio}</p>
    `;
    griglia.appendChild(card);
  });
}


// 4. Calcola il risparmio di CO2 per il tour selezionato
function calcolaImpattoTour() {
  const indice = document.getElementById("select-tour-impatto").value;
  const tour = datiCalcolatore[indice];
  const co2Risparmiata = (tour.km * 0.21).toFixed(2);
  const isInglese = localStorage.getItem("linguaSentieri") === "en";

  // Dizionari rapidi per tradurre i campi dinamici di datiCalcolatore
  const traduzioniCampi = {
    "1. Tour Marittimo - Napoli Fuori Rotta": "1. Maritime Tour - Off-the-Beaten-Path Naples",
    "Tour Marittimo - Napoli Fuori Rotta": "Maritime Tour - Off-the-Beaten-Path Naples",
    "2. Tour in Bici - Sulla Schiena dei Vulcani": "2. Bike Tour - On the Back of Volcanoes",
    "Tour in Bici - Sulla Schiena dei Vulcani": "Bike Tour - On the Back of Volcanoes",
    "3. Tour per Famiglie - I 414 Gradini delle Meraviglie": "3. Family Tour - The 414 Steps of Wonders",
    "Tour per Famiglie - I 414 Gradini delle Meraviglie": "Family Tour - The 414 Steps of Wonders",
    "4. Tour Gastronomico - Il Sapore dei Vicoli": "4. Food Tour - The Taste of the Alleys",
    "Tour Gastronomico - Il Sapore dei Vicoli": "Food Tour - The Taste of the Alleys",
    "5. Tour Culturale - Il Gotico Nascosto": "5. Cultural Tour - Hidden Gothic",
    "Tour Culturale - Il Gotico Nascosto": "Cultural Tour - Hidden Gothic",
    "Solo a piedi": "Walking only",
    "Solo a piedi (slow walking)": "Walking only (slow walking)",
    "A piedi, impatto zero": "On foot, zero impact",
    "Monitoraggio pulizia acque (citizen science) nella Baia di Trentaremi.": "Participatory water cleanliness monitoring (citizen science) in the Bay of Trentaremi.",
    "Divulgazione scientifica sul bradisismo e valorizzazione dei sentieri naturali tra Astroni, Monte Nuovo e Lago d'Averno.": "Scientific outreach on bradyseism and enhancement of natural trails between Astroni, Monte Nuovo, and Lake Avernus.",
    "Valorizzazione degli orti urbani e delle aree pedonali collinari del Petraio.": "Enhancement of urban gardens and pedestrian hillside areas of Petraio.",
    "Assaggi antispreco e sostegno diretto a panifici storici, orti comunitari e artigiani del Rione Sanità e dei Vergini.": "Anti-waste tastings and direct support for historic bakeries, community gardens, and artisans in Rione Sanità and Vergini.",
    "Educazione ambientale per bambini tra gli orti urbani nascosti e le aree pedonali del Petraio.": "Environmental education for children among hidden urban gardens and pedestrian areas of Petraio.",
    "Attività di citizen science, tutela delle calette di Trentaremi e zero rumore lungo il costone di Posillipo.": "Citizen science activities, protection of the coves of Trentaremi, and zero noise along the Posillipo cliff.",
    "Riscoperta del patrimonio medievale popolare tra Forcella, il Lavinaio, Donnaregina Vecchia e Sant'Eligio.": "Rediscovery of the popular medieval heritage between Forcella, Lavinaio, Donnaregina Vecchia, and Sant'Eligio.",
    "Contributo al recupero di chiese e chiostri gestiti da giovani del territorio.": "Contribution to the recovery of churches and cloisters managed by local youth."
  };

  const boxRisultato = document.getElementById("risultato-calcolo");
  boxRisultato.style.display = "block";

  if (isInglese) {
    const nomeEn = traduzioniCampi[tour.nome] || tour.nome;
    const mezzoEn = traduzioniCampi[tour.mezzo] || tour.mezzo;
    const azioneEn = traduzioniCampi[tour.azioneSociale] || tour.azioneSociale;

    boxRisultato.innerHTML = `
      <strong>Result for ${nomeEn}:</strong><br>
      By traveling <strong>${tour.km} km</strong> via <em>${mezzoEn}</em>, you save about <strong>${co2Risparmiata} kg of CO₂</strong> compared to a traditional tourist bus.<br>
      <strong>Direct social impact:</strong> ${azioneEn}
    `;
  } else {
    boxRisultato.innerHTML = `
      <strong>Risultato per ${tour.nome}:</strong><br>
      Percorrendo <strong>${tour.km} km</strong> in modalità <em>${tour.mezzo}</em>, eviti circa <strong>${co2Risparmiata} kg di CO₂</strong> rispetto a un mezzo turistico tradizionale.<br>
      <strong>Impatto sociale diretto:</strong> ${tour.azioneSociale}
    `;
  }
}


document.addEventListener("DOMContentLoaded", () => {
  caricaStatistiche();
  document.getElementById("btn-calcola").addEventListener("click", calcolaImpattoTour);
  calcolaImpattoTour();
});
