// Aviso de cookies (LGPD). Nenhuma medição carrega antes do "Aceitar".
// Para ligar o Google (Ads ou GA4): preencher TAG e liberar no Content-Security-Policy do index.html
//   script-src https://www.googletagmanager.com; connect-src e img-src https://*.google-analytics.com https://*.google.com https://*.googletagmanager.com
(function () {
  var TAG = '', CHAVE = 'cs-cookies', aviso = null, ligado = false;
  var BASE = document.currentScript.src.replace(/consentimento\.js.*$/, '');
  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }
  function ligar() {
    if (!TAG || ligado) return; ligado = true;
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', TAG);
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + TAG; document.head.appendChild(s);
    document.addEventListener('click', function (e) { if (e.target.closest('[data-wa]')) gtag('event', 'generate_lead', { method: 'whatsapp' }); });
  }
  function fechar() { aviso.hidden = true; document.body.classList.remove('com-aviso'); }
  function escolher(v) {
    var antes = ligado; gravar(v); fechar();
    if (v === 'aceito') return ligar();
    document.cookie.split(';').forEach(function (c) { var n = c.split('=')[0].trim(); if (/^_(ga|gcl|gid)/.test(n)) document.cookie = n + '=; Max-Age=0; path=/'; });
    if (antes) location.reload();
  }
  function abrir() {
    if (!aviso) {
      aviso = document.createElement('div'); aviso.className = 'cookies'; aviso.setAttribute('role', 'region'); aviso.setAttribute('aria-label', 'Aviso de cookies');
      aviso.innerHTML = '<p>Posso usar cookies pra medir as visitas do site? Você escolhe. <a href="' + BASE + 'privacidade/">Saiba mais</a></p><div><button type="button">Recusar</button><button type="button">Aceitar</button></div>';
      var b = aviso.querySelectorAll('button');
      b[0].onclick = function () { escolher('recusado'); }; b[1].onclick = function () { escolher('aceito'); };
      document.body.appendChild(aviso);
    }
    aviso.hidden = false; document.body.classList.add('com-aviso');
  }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-cookies]')) { e.preventDefault(); abrir(); } });
  var escolha = ler();
  if (escolha === 'aceito') return ligar();
  if (escolha === 'recusado') return;
  // espera a pessoa rolar (ou 10 s) para não tapar o gancho nem o botão do topo; até lá nada é medido
  var t = setTimeout(primeira, 10000);
  function rolou() { if (scrollY > 250) primeira(); }
  function primeira() { clearTimeout(t); removeEventListener('scroll', rolou); if (!aviso) abrir(); }
  addEventListener('scroll', rolou, { passive: true });
})();
