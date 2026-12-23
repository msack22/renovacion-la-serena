# Plan de desarrollo · La Serena del Gualeyan

Propuesta de renovación del sitio de La Serena del Gualeyan, cabañas en la zona del Gualeyán, Gualeguaychú. Este repositorio tiene una **demo navegable** que se le muestra al dueño para ofrecerle el trabajo; no es el sitio oficial.

- Sitio actual: sin sitio (ver “Qué tiene mal hoy”)
- Demo: https://laserena.devnex.com.ar
- Diseño: “Que el silencio sea tuyo”: foto a pantalla completa, verde monte y salvia, títulos en Young Serif, y una línea de horarios “Un día en La Serena” con fotos reales del río y la costanera de Gualeguaychú.

## Qué tiene mal hoy
- **Hoy no tienen sitio.** El dominio laserenadelgualeyan.com.ar redirige a un sitio de apuestas (1win). Puede que el dominio haya vencido y lo haya registrado otra persona, o que alguien tomó el control de la cuenta.
- Quien busca “La Serena del Gualeyan” y entra al dominio termina en un casino: daña la confianza en el complejo.
- La información que circula en portales (Welcome Argentina, Kayak) no coincide en detalles, como si la pileta es cubierta o descubierta, ni en la distancia al centro.

(Relevado el 22 y 23/12/2026 leyendo el sitio público, sin entrar a ninguna cuenta.)

## Qué mejora la propuesta
- Sitio propio otra vez, con la idea que más los diferencia: cabañas separadas entre sí.
- Consulta por WhatsApp con llegada, salida, adultos, chicos y si viajan con mascota.
- Mapa con la ubicación real (zona del Gualeyán) y el botón “Cómo llegar”.
- Fotos reales de Gualeguaychú (río, costanera, Ñandubaysal) y lugares marcados para las fotos propias de las cabañas.

## Cómo está hecho
- HTML, CSS y JavaScript sin compilación ni dependencias: se abre `index.html` y funciona. Cualquier hosting estático sirve (Cloudflare Pages, GitHub Pages, Netlify).
- `js/sitio.js` (común a todas las propuestas): datos de contacto, formularios que arman el mensaje de WhatsApp, menú del celular, franja de “propuesta” y créditos de fotos.
- `js/config.js` guarda teléfonos y mails. **No se sube a git** (`.gitignore`); en el repo queda `js/config.ejemplo.js` con los campos vacíos.
- Las consultas no pasan por ningún servidor: el formulario abre WhatsApp con el texto armado. No guardamos datos personales.
- Fotos: Wikimedia Commons con licencias libres (ver `CREDITOS.md`). Las que no son del lugar se marcan “Foto ilustrativa” mientras dura la demo.
- Mientras es propuesta: `<meta name="robots" content="noindex">` y el servidor manda `X-Robots-Tag: noindex`, para que Google no la confunda con el sitio oficial.

## Fases

### Fase 0 · Propuesta (hecha)
- Relevamiento del sitio actual, diseño propio, demo publicada en https://laserena.devnex.com.ar.
- Documentos: este plan, el manual de usuario y la propuesta para el dueño (`docs/PROPUESTA.md`).

### Fase 1 · Recuperar el dominio
- Consultar en NIC Argentina (nic.ar) quién figura como titular de laserenadelgualeyan.com.ar y cuándo vence.
- Si el titular sigue siendo el dueño: entrar con su clave fiscal, cambiar los servidores DNS y las contraseñas.
- Si el dominio venció y lo registró un tercero: registrar una alternativa (por ejemplo laserenagualeyan.com.ar) y avisar en Google y en los portales.
- Estimado: de 1 día a 2 semanas, según el caso.

### Fase 2 · Contenido real
- Sesión de fotos del lugar (o fotos que pase el dueño) para reemplazar todas las “Foto ilustrativa”.
- Video corto vertical (15 a 30 s) para la portada y las redes; se puede grabar con el celular.
- Revisar con el dueño cada texto, precio y horario. Corregir lo que la demo dejó como supuesto.
- Logo en SVG si tienen; si no, una versión simple del nombre.
- Estimado: 1 semana, según cuándo lleguen las fotos.

### Fase 3 · Publicación en su dominio
- DNS en Cloudflare, hosting estático con HTTPS y redirecciones desde las páginas viejas.
- Sacar la marca de demo: `demo.activo = false` en `js/config.js` y quitar el `meta robots noindex` de `index.html`.
- Mail con el dominio (por ejemplo reservas@…) en lugar de casillas gratuitas.
- Alta y verificación en Google Search Console y revisión del perfil de Google Maps.
- Estimado: 1 a 2 días.

### Fase 4 · Después de publicar
- Mantenimiento mensual: cambios de tarifas y textos, revisión de enlaces, copia de seguridad, renovación de dominio.
- Estadísticas sin cookies (por ejemplo Cloudflare Web Analytics) para saber cuántas consultas salen del sitio.


## Pendientes para confirmar con el dueño
- Que los datos de contacto de `js/config.js` siguen vigentes.
- Qué fotos propias tienen y si autorizan a usar las de redes.
- Precios, horarios y servicios que la demo tomó del sitio viejo o de portales.

## Probar en la computadora
```bash
cp js/config.ejemplo.js js/config.js   # y completar los datos
python3 -m http.server 8000            # o cualquier servidor estático
# abrir http://localhost:8000
```
