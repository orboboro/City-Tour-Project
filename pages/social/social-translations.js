(() => {
  const translations = new Map([
    ["Recensioni", "Reviews"],
    ["Logo Sentieri Partenopei", "Sentieri Partenopei logo"],
    ["Sentieri Partenopei su Instagram: tour sostenibili, eco-challenge e community per vivere Napoli a passo lento.", "Sentieri Partenopei on Instagram: sustainable tours, eco-challenges, and a community for exploring Naples at a slower pace."],

    // Profile
    ["Logo Instagram di Sentieri Partenopei", "Sentieri Partenopei Instagram logo"],
    ["IL NOSTRO UNICO CANALE SOCIAL", "OUR ONLY SOCIAL MEDIA CHANNEL"],
    ["Sentieri Partenopei su Instagram", "Sentieri Partenopei on Instagram"],
    ["Cammina la città, incontra chi la vive.", "Walk the city and meet the people who live here."],
    ["La community dei tour sostenibili guidati dagli studenti universitari di Napoli. Raccontiamo percorsi a impatto zero, luoghi nascosti, botteghe e storie autentiche dei quartieri.", "A community built around sustainable tours led by university students in Naples. We share zero-impact routes, hidden places, local shops, and real stories from the city’s neighborhoods."],
    ["Seguici su Instagram e scopri Napoli insieme a noi!", "Follow us on Instagram and discover Naples with us!"],

    // Instagram tours
    ["POST, REEL E STORIES", "POSTS, REELS AND STORIES"],
    ["Scopri i nostri Tour su Instagram! 📸", "Discover our tours on Instagram! 📸"],
    ["Resta sempre aggiornato sulle nostre avventure! Attraverso post, Reel e Stories ti portiamo alla scoperta dei luoghi più autentici di Napoli, tra cultura, natura e sostenibilità. Seguici su Instagram per non perdere i nostri prossimi tour!", "Keep up with our adventures! Through posts, Reels, and Stories, we explore Naples’ most authentic places, from local culture to nature and sustainable travel. Follow us on Instagram to hear about our upcoming tours!"],
    ["Luogo:", "Location:"],
    ["Cosa abbiamo scoperto:", "What we discovered:"],
    ["Impatto ambientale:", "Environmental impact:"],
    ["Impatto sociale:", "Social impact:"],
    ["Visualizza il post su Instagram", "View the post on Instagram"],

    ["Apri il post Instagram: Pagaiando nel silenzio verso la Grotta dei Tuoni", "Open Instagram post: Paddling in silence to Grotta dei Tuoni"],
    ["Kayak alla Grotta dei Tuoni a Posillipo", "Kayaking at Grotta dei Tuoni in Posillipo"],
    ["1. Pagaiando nel silenzio verso la Grotta dei Tuoni", "1. Paddling in silence to Grotta dei Tuoni"],
    ["Un'alba in kayak partita da Riva Fiorita insieme ai ragazzi di biologia marina, lontano dal caos delle spiagge affollate.", "We set off from Riva Fiorita at sunrise with marine biology students, far from the bustle of crowded beaches."],
    ["Costone tufaceo di Posillipo, antiche peschiere romane di Palazzo Donn'Anna e Baia di Trentaremi.", "The tuff cliffs of Posillipo, the ancient Roman fish ponds at Palazzo Donn’Anna, and Trentaremi Bay."],
    ["Il rimbombo delle onde nella Grotta dei Tuoni e il monitoraggio partecipativo della pulizia delle acque.", "The roar of the waves inside Grotta dei Tuoni and how to take part in monitoring water quality."],
    ["100% kayak, zero rumore, 0g di CO₂ emessi.", "Entirely by kayak, with zero noise and 0 g of CO₂ emissions."],

    ["Apri il post Instagram: Tra crateri spenti e vigneti eroici nei Campi Flegrei", "Open Instagram post: Extinct craters and steep-slope vineyards in the Phlegraean Fields"],
    ["Cicloturismo tra Cratere degli Astroni e Lago d'Averno", "Cycling between Astroni Crater and Lake Avernus"],
    ["2. Tra crateri spenti e vigneti eroici nei Campi Flegrei", "2. Extinct craters and steep-slope vineyards in the Phlegraean Fields"],
    ["Dalla stazione di Bagnoli fino alle sponde silenziose del Lago d'Averno insieme ai nostri studenti di geologia.", "From Bagnoli station to the quiet shores of Lake Avernus with our geology students."],
    ["Sentieri sterrati lungo il Cratere degli Astroni e l'oasi naturalistica di Monte Nuovo (il vulcano più giovane d'Europa).", "Unpaved trails around Astroni Crater and the Monte Nuovo nature reserve, home to Europe’s youngest volcano."],
    ["I segreti del bradisismo spiegati sul campo e gli antichi cunicoli romani immersi nella natura.", "We learned on site how bradyseism causes the ground to rise and fall, and discovered ancient Roman tunnels surrounded by nature."],
    ["18 km in bicicletta a ritmo lento su percorsi ciclabili.", "18 km by bike at an easy pace along cycle routes."],

    ["Apri il post Instagram: Il sapore autentico dei vicoli tra Rione Sanità e Vergini", "Open Instagram post: Local flavors in the alleys of Rione Sanità and Vergini"],
    ["Antichi panifici e orti urbani al Rione Sanità", "Historic bakeries and urban gardens in Rione Sanità"],
    ["3. Il sapore autentico dei vicoli tra Rione Sanità e Vergini", "3. Local flavors in the alleys of Rione Sanità and Vergini"],
    ["Un percorso \"da studenti per tutti\" lontano dalle solite pizzerie turistiche, alla scoperta del cibo vero e antispreco.", "A student-led route open to everyone, away from the usual tourist pizzerias, to discover authentic local food and ways to reduce food waste."],
    ["Da Porta San Gennaro ai vicoli interni del Rione Sanità, tra orti urbani comunitari e forni storici.", "From Porta San Gennaro to the backstreets of Rione Sanità, passing community gardens and historic bakeries."],
    ["I panifici a conduzione familiare che usano ancora grani antichi campani e le ricette della tradizione contadina.", "Family-run bakeries that still use traditional grain varieties from Campania and recipes passed down through farming communities."],
    ["Sostegno diretto all'economia circolare e agli artigiani del quartiere.", "Direct support for local artisans and the circular economy."],

    ["Apri il post Instagram: Gioielli gotici nascosti e scalinate segrete tra i palazzi", "Open Instagram post: Hidden Gothic treasures and secret stairways among historic buildings"],
    ["Chiostri gotici a Forcella e gradini della Pedamentina", "Gothic cloisters in Forcella and the Pedamentina steps"],
    ["4. Gioielli gotici nascosti e scalinate segrete tra i palazzi", "4. Hidden Gothic treasures and secret stairways among historic buildings"],
    ["Dagli affreschi trecenteschi di Forcella ai 414 gradini della Pedamentina fino al Borgo del Petraio.", "From the 14th-century frescoes of Forcella to the 414 steps of the Pedamentina and on to Borgo del Petraio."],
    ["Santa Maria Donnaregina Vecchia, cortili di Sant'Eligio Maggiore e i pergolati di limoni del Petraio.", "Santa Maria Donnaregina Vecchia, the courtyards of Sant’Eligio Maggiore, and the lemon pergolas of Petraio."],
    ["Simbolismi medievali raccontati senza tecnicismi noiosi e cacce al dettaglio botanico per i più piccoli.", "The stories behind medieval symbols, told in plain language, and a plant-spotting hunt for children."],
    ["Esclusivamente a piedi in aree pedonali lontane dallo smog.", "Entirely on foot through pedestrian areas away from traffic pollution."],

    // Eco-challenges
    ["PARTECIPA E CONDIVIDI", "TAKE PART AND SHARE"],
    ["Le nostre Eco-Challenges 🌱", "Our eco-challenges 🌱"],
    ["Due iniziative per vivere Napoli con più cura, raccontando ogni gesto attraverso le Stories e gli hashtag della community.", "Two ways to take better care of Naples and share each small action through Stories and the community’s hashtags."],
    ["Gruppo di partecipanti con il panorama del Vesuvio", "A group of participants with Mount Vesuvius in the background"],
    ["Passi Sostenibili 👣🌿", "Sustainable Steps 👣🌿"],
    ["Cammina e Pedala a Impatto Zero", "Walk and cycle with zero impact"],
    ["Quanto conosci davvero Napoli? Esplora la città a piedi o in bicicletta, scopri angoli nascosti, fotografa dettagli artistici, botanici o architettonici e condividi la tua esperienza con la nostra community!", "How well do you really know Naples? Explore the city on foot or by bike, find hidden corners, photograph works of art, plants, or architectural details, and share your experience with our community!"],
    ["Obiettivo", "Goal"],
    ["Almeno 5 km a piedi oppure un itinerario in bicicletta, valorizzando il turismo lento e sostenibile.", "Walk at least 5 km or complete a cycling route to promote slow, sustainable tourism."],
    ["Partecipa", "How to take part"],
    ["Pubblica una Story, tagga @sentieripartenopei e usa #PassiSostenibiliNapoli.", "Post a Story, tag @sentieripartenopei, and use #PassiSostenibiliNapoli."],
    ["Premio proposto:", "Proposed prize:"],
    ["borraccia sostenibile e sconto sul prossimo tour, subordinati alla conferma del regolamento.", "a reusable water bottle and a discount on your next tour, subject to confirmation of the rules."],
    ["Scopri la Challenge su Instagram", "See the challenge on Instagram"],
    ["Partecipanti impegnati nella raccolta di rifiuti sulla costa", "Participants picking up litter along the coast"],
    ["Un piccolo gesto per un mare più pulito", "A small action for a cleaner sea"],
    ["Il mare di Napoli è un patrimonio da proteggere! Partecipa alla nostra Eco-Challenge e contribuisci alla pulizia della costa di Posillipo attraverso piccoli gesti concreti, da condividere con tutta la community.", "The waters around Naples are worth protecting! Join our eco-challenge, help clean up the Posillipo coast, and share what you do with the community."],
    ["Raccogli piccoli rifiuti ordinari in un tratto di costa accessibile e sicuro, usando guanti e sacchetti e senza maneggiare materiali pericolosi.", "Pick up small pieces of everyday litter on a safe, accessible stretch of coast. Use gloves and bags, and avoid handling hazardous materials."],
    ["Condividi una fotografia, tagga @sentieripartenopei e usa #MarePulitoPartenope.", "Share a photo, tag @sentieripartenopei, and use #MarePulitoPartenope."],
    ["escursione gratuita in kayak alla Baia di Trentaremi, subordinata alla conferma del regolamento.", "a free kayaking trip to Trentaremi Bay, subject to confirmation of the rules."],
    ["Stories in evidenza:", "Story highlights:"],
    ["regolamenti, consigli e aggiornamenti saranno raccolti nelle sezioni", "look for rules, tips, and updates under"],
    ["e", "and"],

    // Community
    ["SCATTI ILLUSTRATIVI DEL PROGETTO", "ILLUSTRATIVE IMAGES OF THE PROJECT"],
    ["La nostra Community 💚", "Our community 💚"],
    ["Ogni tour è molto più di una semplice passeggiata: è un'occasione per incontrarsi, condividere nuove esperienze e scoprire Napoli insieme. La nostra community cresce attraverso i sorrisi, le fotografie e i ricordi di chi sceglie di esplorare la città con noi!", "Every tour is an opportunity to meet people, share new experiences, and discover Naples together. Our community grows with every smile, photo, and memory from the people who explore the city with us!"],
    ["Gruppo in kayak lungo la costa napoletana", "A group kayaking along the Naples coast"],
    ["Un mare di sorrisi e nuove amicizie! 🛶🌊", "Plenty of smiles and new friends out on the water! 🛶🌊"],
    ["Gruppo in passeggiata tra i vicoli di Napoli", "A group walking through the alleys of Naples"],
    ["Tra vicoli, storie e nuove scoperte. 🏛️💚", "Winding alleys, local stories, and new discoveries. 🏛️💚"],
    ["Amici durante una pausa di street food", "Friends stopping for street food"],
    ["Nuovi amici, sapori autentici e tante risate. 🍕✨", "New friends, local flavors, and plenty of laughter. 🍕✨"],
    ["Gruppo davanti a una fortezza storica", "A group in front of a historic fortress"],
    ["Le esplorazioni più belle sono quelle che si condividono.", "The best discoveries are the ones we share."],
    ["Esploratori urbani davanti a un dettaglio in pietra", "Urban explorers looking at a carved stone detail"],
    ["Ogni dettaglio può diventare una storia.", "Every detail has a story to tell."],
    ["Panorama sulla baia di Napoli", "Panoramic view of the Bay of Naples"],
    ["Una vista, mille prospettive.", "One view, a thousand perspectives."],
    ["Anche tu fai parte della nostra storia! 📸", "You’re part of our story too! 📸"],
    ["Condividi i momenti più belli delle tue esplorazioni, tagga @sentieripartenopei nelle tue Stories e potresti vedere la tua foto ricondivisa nella nostra community!", "Share the highlights of your adventures and tag @sentieripartenopei in your Stories. We might reshare your photo with the community!"],
    ["Entra nella Community su Instagram", "Join our community on Instagram"],

    // Coming soon
    ["IN PREPARAZIONE", "IN THE WORKS"],
    ["Le nostre avventure non finiscono qui! Stiamo preparando nuovi contenuti, nuove esperienze e tante sorprese per la community. Seguici su Instagram per scoprire cosa arriverà prossimamente!", "Our adventures are far from over! We’re working on new content, new experiences, and plenty of surprises for the community. Follow us on Instagram to see what’s coming next!"],
    ["Prossimamente", "Coming soon"],
    ["Risultati delle Eco-Challenges 🏆", "Eco-challenge results 🏆"],
    ["Chi saranno i protagonisti delle nostre sfide sostenibili? Presto condivideremo risultati, fotografie e iniziative più belle della community!", "Who will stand out in our eco-challenges? We’ll soon share the results, photos, and highlights from the community!"],
    ["In preparazione", "In the works"],
    ["Le voci di Napoli 🎤", "Voices of Naples 🎤"],
    ["Stiamo preparando nuovi Reel e interviste dedicati a fornai, artigiani, custodi delle tradizioni e storie dei quartieri napoletani.", "We’re preparing new Reels and interviews featuring bakers, artisans, people keeping local traditions alive, and stories from Naples’ neighborhoods."],
    ["Novità in arrivo", "Up next"],
    ["Nuovi Tour in arrivo 🗺️", "New tours on the way 🗺️"],
    ["Nuovi itinerari, luoghi nascosti ed esperienze tutte da vivere: continua a seguirci per scoprire le prossime avventure.", "Follow us for new routes, hidden places, and more experiences to try on our next adventures."],
    ["Non perderti le prossime novità! 💚", "Stay in the loop! 💚"],
    ["Seguici su Instagram per conoscere in anteprima i nuovi tour, scoprire i risultati delle challenge e restare parte della nostra community.", "Follow us on Instagram to be among the first to hear about new tours, see the challenge results, and stay connected with our community."],
    ["Seguici su Instagram", "Follow us on Instagram"]
  ]);

  const bindings = [];

  function bindTranslation(node, property) {
    const original = node[property];
    const text = original.trim();
    const translation = translations.get(text.replace(/\s+/g, " "));
    if (translation) {
      bindings.push({ node, property, original, english: original.replace(text, () => translation) });
    }
  }

  document.addEventListener("sentieri:language-change", ({ detail: language }) => {
    if (bindings.length === 0) {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        bindTranslation(walker.currentNode, "nodeValue");
      }

      const attributes = document.querySelectorAll("[alt], [aria-label], meta[name='description']");
      attributes.forEach((element) => {
        for (const attribute of element.attributes) {
          if (["alt", "aria-label", "content"].includes(attribute.name)) {
            bindTranslation(attribute, "value");
          }
        }
      });

      document.querySelectorAll("img[data-src-en]").forEach((image) => {
        const source = image.getAttributeNode("src");
        bindings.push({ node: source, property: "value", original: source.value, english: image.dataset.srcEn });
      });
    }

    document.documentElement.lang = language;
    const useEnglish = language === "en";
    for (const { node, property, original, english } of bindings) {
      node[property] = useEnglish ? english : original;
    }
  });
})();
