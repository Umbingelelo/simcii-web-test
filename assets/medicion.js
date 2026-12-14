// SIMCII · medición: clics y Web Vitals al dataLayer de Google Tag Manager (GTM-PC4VTKB6),
// y el aviso de cookies que actualiza el modo de consentimiento.
// La demo guiada empuja sus eventos desde guia.js y los mapas desde site.js.
// Cada evento lleva todos sus parámetros para no heredar valores de un evento anterior.
(function () {
  var dl = (window.dataLayer = window.dataLayer || []);
  var mide = function (event, params) { dl.push(Object.assign({ event: event }, params)); };

  var ubicacion = function (el) {
    if (el.closest('header, .nav, .page-header')) return 'nav';
    if (el.closest('footer')) return 'pie';
    if (el.closest('.hero')) return 'hero';
    if (el.closest('#demo')) return 'cierre';
    return 'cuerpo';
  };
  var TIPOS = { soluciones: 'solucion', industrias: 'industria', guias: 'guia' };

  document.addEventListener('click', function (ev) {
    var resumen = ev.target.closest('details > summary');
    if (resumen && !resumen.parentElement.open) {
      var pregunta = Array.prototype.filter.call(resumen.childNodes, function (n) { return n.nodeType === 3; })
        .map(function (n) { return n.textContent; }).join('').trim();
      mide('faq_abrir', { faq_pregunta: pregunta });
      return;
    }

    var a = ev.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (href.indexOf('mailto:') === 0) {
      mide('contacto_email_click', { cta_ubicacion: ubicacion(a) });
    } else if (/#demo$/.test(href)) {
      mide('cta_demo_click', { cta_ubicacion: ubicacion(a), cta_texto: a.textContent.trim().slice(0, 100) });
    } else if (a.host === location.host) {
      var tipo = TIPOS[a.pathname.split('/')[1]];
      if (tipo) mide('select_content', { content_type: tipo, content_id: a.pathname, cta_ubicacion: ubicacion(a) });
    }
  }, true);

  // Core Web Vitals de usuarios reales: Search Console no tiene tráfico suficiente para mostrarlos.
  var vitals = function () {
    import('https://cdn.jsdelivr.net/npm/web-vitals@5/+esm').then(function (wv) {
      var manda = function (m) {
        mide('web_vitals', {
          metric_name: m.name,
          metric_value: Math.round(m.name === 'CLS' ? m.value * 1000 : m.value),
          metric_rating: m.rating,
          metric_id: m.id,
        });
      };
      wv.onLCP(manda); wv.onINP(manda); wv.onCLS(manda); wv.onFCP(manda); wv.onTTFB(manda);
    }, function () { /* CDN bloqueado (p. ej. bloqueador de anuncios): sin métricas, sin error */ });
  };
  if ('requestIdleCallback' in window) requestIdleCallback(vitals, { timeout: 3000 }); else setTimeout(vitals, 1500);

  // Aviso de cookies. El fragmento de GTM en <head> parte con publicidad denegada y analítica concedida,
  // y aplica la decisión guardada antes de cargar GTM; aquí sólo se pregunta y se guarda.
  var CLAVE = 'simcii-cookies';
  var CONSENTIMIENTO = {
    si: { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' },
    no: { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' },
  };
  var guardada = function () { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } };
  var aviso = null;
  var decide = function (decision) {
    try { localStorage.setItem(CLAVE, decision); } catch (e) { /* modo privado: vale sólo para esta visita */ }
    window.gtag('consent', 'update', CONSENTIMIENTO[decision]);
    aviso.remove();
    aviso = null;
  };
  var pregunta = function () {
    if (aviso) return;
    aviso = document.createElement('section');
    aviso.className = 'cookies';
    aviso.setAttribute('aria-label', 'Cookies');
    aviso.innerHTML = '<p>Usamos cookies de analítica para saber cómo se usa el sitio y mejorarlo. Si acepta, también usaremos cookies de publicidad para medir campañas.</p>'
      + '<div><button type="button" class="btn btn-2" data-cookies="no">Rechazar</button><button type="button" class="btn btn-1" data-cookies="si">Aceptar</button></div>';
    aviso.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-cookies]');
      if (b) decide(b.dataset.cookies);
    });
    document.body.append(aviso);
  };
  if (!guardada()) pregunta();
  // «Cookies» en el pie permite cambiar la decisión
  var legal = document.querySelector('.pie-legal, .pff-legal');
  if (legal) {
    var enlace = document.createElement('button');
    enlace.type = 'button';
    enlace.className = 'cookies-enlace';
    enlace.textContent = 'Cookies';
    enlace.addEventListener('click', pregunta);
    legal.append(enlace);
  }
})();
