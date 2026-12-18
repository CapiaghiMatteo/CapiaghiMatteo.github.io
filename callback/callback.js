'use strict';
(function () {
  history.replaceState(null, '', location.pathname);
  const status = document.getElementById('status');
  status.textContent = 'Il ritorno verificato non è stato completato. Torna a MyFinance dalle app recenti e avvia nuovamente il collegamento. Questa pagina non può completare il consenso.';
})();
