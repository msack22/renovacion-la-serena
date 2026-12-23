/*
 * sitio.js — comportamiento común de las propuestas de renovación.
 * No depende de ninguna librería. Lee:
 *   window.CONFIG    (js/config.js, o js/config.ejemplo.js si no existe): contactos y modo demo
 *   window.CREDITOS  (js/creditos.js): autores y licencias de las fotos
 * Ver docs/MANUAL-DE-USUARIO.md para cambiar textos, precios y fotos.
 */
(function () {
  "use strict";

  var C = window.CONFIG || {};
  var contacto = C.contacto || {};
  var demo = C.demo || {};

  // Número de WhatsApp sin espacios ni signos, como lo pide wa.me
  function soloDigitos(s) { return String(s || "").replace(/\D/g, ""); }

  function linkWhatsApp(mensaje) {
    var n = soloDigitos(contacto.whatsapp);
    if (!n) return null;
    return "https://wa.me/" + n + (mensaje ? "?text=" + encodeURIComponent(mensaje) : "");
  }

  // 1. Datos de contacto: <a data-contacto="whatsapp|telefono|email"> y <span data-dato="direccion">
  document.querySelectorAll("[data-contacto]").forEach(function (el) {
    var tipo = el.getAttribute("data-contacto");
    var valor = contacto[tipo];
    if (!valor) { el.setAttribute("hidden", ""); return; }
    if (tipo === "whatsapp") el.href = linkWhatsApp(el.getAttribute("data-mensaje") || C.mensajeWhatsApp || "");
    if (tipo === "telefono") el.href = "tel:+" + soloDigitos(valor);
    if (tipo === "email") el.href = "mailto:" + valor;
    if (tipo === "telefono2") el.href = "tel:+" + soloDigitos(valor);
    if (tipo === "whatsapp" || tipo === "telefono" || tipo === "telefono2") {
      el.target = tipo === "whatsapp" ? "_blank" : "";
      if (tipo === "whatsapp") el.rel = "noopener";
    }
    var texto = el.querySelector("[data-valor]");
    if (texto) texto.textContent = valor;
  });
  document.querySelectorAll("[data-dato]").forEach(function (el) {
    var v = contacto[el.getAttribute("data-dato")];
    if (v) el.textContent = v; else el.setAttribute("hidden", "");
  });

  // 2. Formularios que arman un mensaje de WhatsApp (no guardan nada en ningún servidor)
  document.querySelectorAll("form[data-whatsapp]").forEach(function (form) {
    var aviso = form.querySelector("[data-aviso]");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var lineas = [form.getAttribute("data-whatsapp")];
      form.querySelectorAll("[name]").forEach(function (campo) {
        if ((campo.type === "radio" || campo.type === "checkbox") && !campo.checked) return;
        var v = String(campo.value || "").trim();
        if (!v) return;
        if (campo.type === "date") v = v.split("-").reverse().join("/");
        var etiqueta = campo.getAttribute("data-etiqueta") || campo.name;
        lineas.push(etiqueta + ": " + v);
      });
      var url = linkWhatsApp(lineas.join("\n"));
      if (!url) {
        if (aviso) aviso.textContent = "Falta cargar el número de WhatsApp en js/config.js.";
        return;
      }
      if (aviso) aviso.textContent = "Se abrió WhatsApp con tu consulta. Si no se abrió, revisá que el navegador no haya bloqueado la ventana.";
      window.open(url, "_blank", "noopener");
    });
  });

  // 3. Fechas: la salida no puede ser antes que la entrada
  document.querySelectorAll("[data-fecha-desde]").forEach(function (desde) {
    var hasta = document.getElementById(desde.getAttribute("data-fecha-desde"));
    var hoy = new Date();
    var iso = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    desde.min = iso;
    if (hasta) {
      hasta.min = iso;
      desde.addEventListener("change", function () {
        hasta.min = desde.value || iso;
        if (hasta.value && hasta.value < desde.value) hasta.value = "";
      });
    }
  });

  // 4. Menú del celular
  var boton = document.querySelector("[data-menu-boton]");
  var menu = document.querySelector("[data-menu]");
  if (boton && menu) {
    boton.addEventListener("click", function () {
      var abierto = boton.getAttribute("aria-expanded") === "true";
      boton.setAttribute("aria-expanded", String(!abierto));
      menu.classList.toggle("abierto", !abierto);
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        boton.setAttribute("aria-expanded", "false");
        menu.classList.remove("abierto");
      });
    });
  }

  // 5. Modo demo: franja aclaratoria y aviso de fotos ilustrativas
  if (demo.activo) {
    document.documentElement.classList.add("es-demo");
    var franja = document.createElement("aside");
    franja.className = "franja-demo";
    franja.setAttribute("aria-label", "Aviso de propuesta");
    franja.innerHTML =
      "<span>Propuesta de rediseño. No es el sitio oficial" +
      (demo.autor ? ", la preparó " + demo.autor : "") + ".</span>" +
      (demo.sitioActual ? ' <a href="' + demo.sitioActual + '" rel="nofollow noopener" target="_blank">Ver el sitio actual</a>' : "") +
      ' <button type="button" aria-label="Ocultar aviso">Ocultar</button>';
    franja.querySelector("button").addEventListener("click", function () { franja.remove(); });
    document.body.appendChild(franja);
  }

  // 6. Créditos de las fotos (obligatorio por las licencias Creative Commons)
  var lista = document.querySelector("[data-creditos]");
  if (lista && Array.isArray(window.CREDITOS)) {
    window.CREDITOS.forEach(function (c) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = c.fuente; a.textContent = c.titulo; a.rel = "nofollow noopener"; a.target = "_blank";
      li.appendChild(a);
      li.appendChild(document.createTextNode(" — " + (c.autor || "autor sin nombre") + ", "));
      var l = document.createElement("a");
      l.href = c.licencia_url || c.fuente; l.textContent = c.licencia; l.rel = "nofollow noopener license"; l.target = "_blank";
      li.appendChild(l);
      lista.appendChild(li);
    });
  }

  // 7. Año del pie
  document.querySelectorAll("[data-anio]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
