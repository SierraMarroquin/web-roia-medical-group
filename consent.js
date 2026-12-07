/* Gestor de consentimiento de cookies · ROIA Medical Group
   Para activar Google Analytics 4, pon aquí el ID de medición (G-XXXXXXXXXX).
   Mientras esté vacío, la web no instala ninguna cookie y el aviso no aparece. */
var GA_ID = 'G-WQC2KTEKD6';

(function () {
  var KEY = 'cookie-consent-v1';
  var MAX_AGE_DAYS = 365;

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!v || !v.date) return null;
      if ((Date.now() - v.date) / 86400000 > MAX_AGE_DAYS) return null;
      return v;
    } catch (e) { return null; }
  }
  function save(analytics) {
    var v = { analytics: !!analytics, date: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
    apply(v);
    hide();
  }

  var gaLoaded = false;
  function apply(v) {
    if (!GA_ID) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { dataLayer.push(arguments); };
    if (!gaLoaded) {
      gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
    }
    gtag('consent', 'update', { analytics_storage: v && v.analytics ? 'granted' : 'denied' });
    if (v && v.analytics && !gaLoaded) {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
      document.head.appendChild(s);
      gtag('js', new Date());
      gtag('config', GA_ID);
      (function(){var p=location.pathname;if(window.clarity||/^(\/[a-z]{2})?\/(club|recepcion|reservas|pedido|panel|gracias|contacto|pide-tu-cita|cita|booking|contact|in-person-appointment|online-consultation|second-opinion|thanks|trabaja|empleo)/.test(p))return;(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,'clarity','script','zpbtidpxmb');window.clarity('consent');})();
      gaLoaded = true;
    }
    if (v && !v.analytics) {
      document.cookie.split(';').forEach(function (c) {
        var n = c.split('=')[0].trim();
        if (n.indexOf('_ga') === 0) {
          document.cookie = n + '=; Max-Age=0; path=/';
          document.cookie = n + '=; Max-Age=0; path=/; domain=.' + location.hostname.replace(/^www\./, '');
        }
      });
    }
  }

  var css = '.ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:100;max-width:560px;background:#fff;color:#1E1B18;border-radius:14px;box-shadow:0 12px 40px rgba(22,33,30,.25);padding:22px;font:15px/1.5 Outfit,system-ui,sans-serif;display:none}' +
    '.ck.on{display:block}.ck h2{font-size:18px;font-weight:500;margin:0 0 6px}.ck p{margin:0 0 14px;color:#4A433C}.ck a{color:#6B5A4A}' +
    '.ck .row{display:flex;flex-wrap:wrap;gap:10px}.ck button{flex:1 1 140px;min-height:44px;border-radius:999px;font:inherit;cursor:pointer;border:1px solid #1E1B18}' +
    '.ck .acc,.ck .rej{background:#1E1B18;color:#fff}.ck .cfg{background:#fff;color:#1E1B18}' +
    '.ck .opts{display:none;border-top:1px solid #E4DDD3;margin:4px 0 14px;padding-top:12px}.ck.cfgon .opts{display:block}' +
    '.ck label{display:flex;gap:10px;align-items:flex-start;margin-bottom:10px}.ck input{width:18px;height:18px;margin-top:3px;accent-color:#6B5A4A}' +
    '.ck small{display:block;color:#6B6157}';
  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div');
    d.className = 'ck'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Preferencias de cookies');
    var analytics = GA_ID
      ? '<label><input type="checkbox" id="ck-an"> <span>Análisis (Google Analytics y Microsoft Clarity)<small>Nos ayudan a saber cuántas personas visitan la web, qué páginas leen y dónde pulsan. Datos agregados y anónimos.</small></span></label>'
      : '<p><small>Ahora mismo esta web no usa cookies de análisis ni de publicidad.</small></p>';
    d.innerHTML = '<h2>Cookies</h2><p>Usamos cookies técnicas, necesarias para que la web funcione, y, solo si las aceptas, cookies de análisis para mejorarla. <a href="/cookies">Política de cookies</a>.</p>' +
      '<div class="opts"><label><input type="checkbox" checked disabled> <span>Técnicas<small>Imprescindibles. Guardan, por ejemplo, tu elección sobre las cookies.</small></span></label>' + analytics + '</div>' +
      '<div class="row"><button class="rej" type="button">Rechazar</button><button class="cfg" type="button">Configurar</button><button class="acc" type="button">Aceptar</button></div>';
    document.body.appendChild(d);
    d.querySelector('.acc').onclick = function () {
      if (d.classList.contains('cfgon')) { var c = d.querySelector('#ck-an'); save(c ? c.checked : false); } else { save(true); }
    };
    d.querySelector('.rej').onclick = function () { save(false); };
    d.querySelector('.cfg').onclick = function () {
      d.classList.add('cfgon'); this.style.display = 'none';
      d.querySelector('.acc').textContent = 'Guardar selección';
    };
    return d;
  }
  var box;
  function show(cfg) {
    box = box || build();
    var v = read(), c = box.querySelector('#ck-an');
    if (c) c.checked = !!(v && v.analytics);
    if (cfg) { box.classList.add('cfgon'); box.querySelector('.cfg').style.display = 'none'; box.querySelector('.acc').textContent = 'Guardar selección'; }
    box.classList.add('on');
  }
  function hide() { if (box) box.classList.remove('on'); }
  window.openCookieSettings = function () { show(true); };

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (t) { e.preventDefault(); show(true); }
  });
  var v = read();
  if (v) apply(v); else if (GA_ID) show(false);
})();
