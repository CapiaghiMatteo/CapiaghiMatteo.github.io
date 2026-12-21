'use strict';
(function () {
  const search = location.search;
  const fragment = location.hash;
  history.replaceState(null, '', location.pathname);
  const status = document.getElementById('status');
  const link = document.getElementById('return');
  status.textContent = 'Nessuna risposta bancaria valida. Torna a MyFinance; non inserire password o codici in questa pagina.';
  if(location.protocol !== 'https:' || location.hostname !== 'capiaghimatteo.github.io' || location.pathname !== '/callback/' || fragment)return;
  const params = new URLSearchParams(search);
  if(params.getAll('state').length !== 1 || params.getAll('code').length + params.getAll('error').length !== 1)return;
  const state = params.get('state'), code = params.get('code'), error = params.get('error');
  if(!/^[A-Za-z0-9._~-]{1,128}$/.test(state || '') || !/^[A-Za-z0-9._~-]{1,512}$/.test(code || error || ''))return;
  const query = 'state=' + encodeURIComponent(state) + '&' + (code ? 'code=' + encodeURIComponent(code) : 'error=' + encodeURIComponent(error));
  link.href = 'intent://capiaghimatteo.github.io/callback/?' + query + '#Intent;scheme=https;package=it.myfinance.app;end';
  link.hidden = false;
  status.textContent = 'La banca è tornata in una scheda separata. Premi Apri MyFinance per consegnare la risposta all’app. MyFinance verificherà il collegamento Android e il consenso avviato sul tuo telefono.';
  setTimeout(function () {
    link.hidden = true;
    link.removeAttribute('href');
    status.textContent = 'Il ritorno è scaduto. Avvia un nuovo collegamento da MyFinance.';
  }, 120000);
})();
