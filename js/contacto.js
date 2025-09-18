(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-contacto');
    if (!form) return;

    // Campos
    const nombre   = document.getElementById('nombre');
    const email    = document.getElementById('email');
    const telCode  = document.getElementById('telCode');
    const telNumber= document.getElementById('telNumber');
    const telHidden= document.getElementById('telefono'); // se envía
    const interes  = document.getElementById('interes');
    const mensaje  = document.getElementById('mensaje');
    const acepto   = document.getElementById('acepto');
    const submitBtn= form.querySelector('button[type="submit"]');
    const waBtn    = document.getElementById('wa-cta');

    // Helpers
    const errBox = (el) => el?.closest('.field')?.querySelector('.error') || el?.parentElement?.querySelector('.error');
    const setError = (el, msg='') => {
      const b = errBox(el);
      if (b) b.textContent = msg;
      el?.setAttribute('aria-invalid', msg ? 'true' : 'false');
      return !msg; // true si OK
    };
    const required = (v) => String(v || '').trim().length > 0;
    const isEmail  = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(String(v||'').trim());
    const isLocalPhone = (v) => /^\d[\d\s-]{6,14}$/.test(String(v||'').trim());
    const formatLocal  = (v) => String(v||'').replace(/[^\d\s-]/g,'').replace(/\s{2,}/g,' ').trim();

    // Validaciones
    const vNombre  = () => required(nombre.value) && nombre.value.trim().length >= 3
                        ? setError(nombre) : setError(nombre, 'Ingresa tu nombre completo.');
    const vEmail   = () => !required(email.value) ? setError(email,'Ingresa tu email.')
                        : isEmail(email.value)     ? setError(email) : setError(email,'Email no válido.');
    const vTel     = () => !required(telNumber.value) ? setError(telNumber,'Ingresa tu teléfono.')
                        : isLocalPhone(telNumber.value) ? setError(telNumber) : setError(telNumber,'Teléfono no válido.');
    const vInteres = () => required(interes.value) ? setError(interes) : setError(interes,'Selecciona una opción.');
    const vMensaje = () => !required(mensaje.value) ? setError(mensaje,'Escribe un mensaje.')
                        : mensaje.value.trim().length >= 10 ? setError(mensaje) : setError(mensaje,'Agrega un poco más de detalle.');
    const vAcepto  = () => (acepto.checked ? (acepto.setAttribute('aria-invalid','false'), true)
                                           : (acepto.setAttribute('aria-invalid','true'), false));

    // Live
    nombre.addEventListener('input', vNombre);
    email.addEventListener('input', vEmail);
    telNumber.addEventListener('input', () => {
      telNumber.value = formatLocal(telNumber.value);
      vTel();
      updateWhatsApp();
    });
    telCode.addEventListener('change', updateWhatsApp);
    interes.addEventListener('change', vInteres);
    mensaje.addEventListener('input', vMensaje);
    acepto.addEventListener('change', vAcepto);

    // WhatsApp dinámico
    function updateWhatsApp() {
      if (!waBtn) return;
      const fullPhone = `${telCode.value} ${telNumber.value.trim()}`.trim();
      const txt = `Hola EV PLUS ENERGY, soy ${nombre.value || '(sin nombre)'}.
Me interesa: ${interes.value || '(sin seleccionar)'}.
Tel: ${fullPhone || '(sin teléfono)'}.
Mensaje: ${mensaje.value || '(sin mensaje)'}.
¿Podemos hablar?`;
      waBtn.href = 'https://wa.me/50688888888?text=' + encodeURIComponent(txt);
    }
    updateWhatsApp();

    // Botón estado
    const setSubmitting = (on) => {
      if (!submitBtn) return;
      submitBtn.disabled = on;
      submitBtn.textContent = on ? 'Enviando…' : 'Enviar mensaje';
    };

    // Submit
    form.addEventListener('submit', (e) => {
      // Honeypot
      const honey = form.querySelector('input[name="_honey"]');
      if (honey && honey.value) { e.preventDefault(); return; }

      const ok =
        vNombre()  &
        vEmail()   &
        vTel()     &
        vInteres() &
        vMensaje() &
        vAcepto();

      if (!ok) {
        e.preventDefault();
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        firstInvalid?.focus({ preventScroll: false });
        return;
      }

      // Combinar tel real para envío
      telHidden.value = `${telCode.value} ${telNumber.value.trim()}`.trim();
      setSubmitting(true);
    });
  });
})();
