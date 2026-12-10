// Formulario de demo en páginas estáticas — mismo endpoint que el CTA del homepage (/api/contact)
document.addEventListener('DOMContentLoaded', function () {
  // Eventos para Google Tag Manager (ver assets/medicion.js)
  var mide = function (event, params) { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: event }, params)); };
  var ruta = location.pathname.replace(/\.html$/, '').split('/');
  var industria = ruta[1] === 'industrias' ? ruta[2] : undefined;
  document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
    var input = form.querySelector('input[type="email"]');
    var button = form.querySelector('button[type="submit"]');
    var errorEl = form.querySelector('[data-form-error]');
    errorEl.setAttribute('role', 'alert');
    input.addEventListener('focus', function () { mide('demo_inicio', { form_id: 'demo_pagina' }); }, { once: true });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var email = (input.value || '').trim();
      if (!email || button.disabled) return;
      button.disabled = true;
      button.textContent = 'Enviando…';
      errorEl.hidden = true;
      try {
        var r = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email }),
        });
        var data = await r.json().catch(function () { return {}; });
        if (!r.ok || !data.ok) {
          throw new Error(data.error || 'No se pudo enviar. Intenta nuevamente.');
        }
        mide('generate_lead', { form_id: 'demo_pagina', industria: industria, lecturas: undefined, sitios: undefined, estaciones: undefined, dolor: undefined });
        var ok = document.createElement('div');
        ok.className = 'page-form-success';
        ok.setAttribute('role', 'status');
        ok.innerHTML = '<span class="tag"><span class="dot dot-ok"></span>Recibido</span><span class="msg">Gracias. Te contactaremos pronto.</span>';
        form.replaceWith(ok);
      } catch (err) {
        mide('demo_error', { form_id: 'demo_pagina', error_tipo: 'envio', paso_numero: 1 });
        errorEl.textContent = (err && err.message && err.message !== 'Failed to fetch') ? err.message : 'Sin conexión. Intenta nuevamente.';
        errorEl.hidden = false;
        button.disabled = false;
        button.textContent = 'Solicitar demo';
      }
    });
  });
});
