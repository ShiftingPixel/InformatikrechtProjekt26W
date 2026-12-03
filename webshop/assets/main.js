// Cookie-Banner: Auswahl wird gespeichert und nur einmal gefragt.
// window.name hält die Auswahl auch, wenn die Seiten direkt als Datei geöffnet werden.
function getConsent() {
  try {
    var saved = localStorage.getItem('consent');
    if (saved) return saved;
  } catch (e) {}
  return window.name.startsWith('consent:') ? window.name.slice(8) : null;
}

function setConsent(value) {
  try { localStorage.setItem('consent', value); } catch (e) {}
  window.name = 'consent:' + value;
  document.getElementById('cookie').hidden = true;
}

// Auswahl jederzeit ändern (Widerruf, Art. 7 Abs. 3 DSGVO)
function showCookieBanner() {
  document.getElementById('cookie').hidden = false;
  document.querySelector('#cookie button').focus();
}

if (!getConsent()) {
  document.getElementById('cookie').hidden = false;
}
