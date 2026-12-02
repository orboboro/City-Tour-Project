let formPrenotazione = document.getElementById('form-prenotazione');
let tourPrenotato = null;

// Chiamata dal bottone "Prenota" di ogni card
function apriPrenotazione(nomeTour) {
  tourPrenotato = nomeTour;
  document.getElementById('form-titolo').textContent = 'Prenota: ' + nomeTour;
  formPrenotazione.style.display = 'block';
  formPrenotazione.scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('annulla-prenotazione').addEventListener('click', function () {
  formPrenotazione.reset();
  formPrenotazione.style.display = 'none';
});

formPrenotazione.addEventListener('submit', function (e) {
  e.preventDefault();

  let prenotazione = {
    tour: tourPrenotato,
    nome: document.getElementById('pren-nome').value.trim(),
    cognome: document.getElementById('pren-cognome').value.trim(),
    lingua: document.getElementById('pren-lingua').value,
    email: document.getElementById('pren-email').value.trim(),
    posti: parseInt(document.getElementById('pren-posti').value, 10),
    offerta: parseFloat(document.getElementById('pren-offerta').value)
  };

  if (prenotazione.posti < 1 || prenotazione.posti > 5) {
    alert('Puoi prenotare da 1 a 5 posti.');
    return;
  }

  console.log('Prenotazione:', prenotazione);
  alert('Grazie ' + prenotazione.nome + '! Prenotazione ricevuta per il tour "' + prenotazione.tour + '".');

  formPrenotazione.reset();
  formPrenotazione.style.display = 'none';
});