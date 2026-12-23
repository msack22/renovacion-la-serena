# Manual de usuario · La Serena del Gualeyan

Este manual es para el equipo de La Serena del Gualeyan: qué hace el sitio nuevo, cómo llegan las consultas y cómo se cambia lo que cambia seguido. La primera parte no requiere conocimientos técnicos.

## Qué hace el sitio
- Se ve bien en el celular, que es desde donde entra casi todo el mundo.
- Cada botón de contacto abre WhatsApp, el teléfono o el mail con un toque.
- Los formularios **no mandan datos a ningún servidor**: arman un mensaje de WhatsApp con lo que completó la persona y lo dejan listo para enviar a su número oficial. No hay base de datos que cuidar.

## Cómo te llegan las consultas
Cuando alguien completa el formulario y toca “Enviar”, se le abre WhatsApp con un mensaje así:

```
Hola, quiero consultar disponibilidad…
Llegada: 10/01/2027
Salida: 12/01/2027
Personas: 2
```

Te llega como cualquier otro WhatsApp, al número configurado. Respondé desde el mismo chat. Si usan WhatsApp Business, conviene crear una respuesta rápida con tarifas y formas de pago.

## Qué conviene revisar seguido
- Que el número de WhatsApp sea el que atienden.
- Precios y promociones (una vez por temporada).
- Fotos: cuando tengan fotos nuevas y lindas, mándenlas.

## Cómo pedir un cambio
Mandá por WhatsApp o mail qué querés cambiar (texto, precio, foto) y en qué parte del sitio. Lo actualizamos y te avisamos cuando está publicado. Si alguien de su equipo prefiere hacerlo, la parte técnica está abajo.

---

## Parte técnica: dónde está cada cosa
| Qué | Archivo |
|---|---|
| Textos y secciones | `index.html` (cada sección tiene un comentario que la nombra) |
| Teléfonos, WhatsApp y mail | `js/config.js` (no se sube a git; el modelo es `js/config.ejemplo.js`) |
| Colores y letras | `css/estilos.css` (los colores están arriba, en `:root`) |
| Fotos | carpeta `img/` |
| Créditos de las fotos | `js/creditos.js` y `CREDITOS.md` |

## Cambiar los datos de contacto
En `js/config.js`:
```js
window.CONFIG.contacto = {
  whatsapp: "+54 9 0000 000000",   // con el 9 para que funcione WhatsApp
  telefono: "+54 0000 000000",
  email: "consultas@sudominio.com.ar"
};
```
Si dejás un dato vacío, su botón desaparece solo.

## Cambiar una foto
1. Usá una foto horizontal de al menos 1.200 px de ancho (la de portada, 1.800 px). Comprimila para que pese menos de 400 KB (por ejemplo con squoosh.app).
2. Guardala en `img/` con el **mismo nombre** que la que reemplaza. Así no hay que tocar el HTML.
3. Si es una foto propia, sacale la clase `ilustrativa` a su `<figure>` en `index.html` y borrá su renglón en `js/creditos.js` y `CREDITOS.md`.
4. Cambiá el texto `alt` para que describa la foto nueva: lo leen los lectores de pantalla y Google.

## Pasar de propuesta a sitio oficial
1. En `js/config.js`, poner `demo: { activo: false }`: desaparece la franja de “Propuesta” y las marcas de “Foto ilustrativa”.
2. En `index.html`, borrar la línea `<meta name="robots" content="noindex, nofollow">`.
3. Publicar en el dominio propio (ver `docs/PLAN-DE-DESARROLLO.md`, fase 3).

## Preguntas frecuentes
**¿Dónde quedan guardadas las consultas?** En el WhatsApp de ustedes. El sitio no guarda nada.

**¿Puedo ver cuánta gente entra?** Sí, al publicar se activa una estadística sin cookies (fase 4 del plan).

**¿Qué pasa si se vence una tarifa y no la cambié?** Si la tarifa tiene fecha, se oculta sola y el sitio invita a consultar.
