# La Serena del Gualeyan · propuesta de sitio nuevo

Demo de renovación del sitio de La Serena del Gualeyan (cabañas en la zona del Gualeyán, Gualeguaychú), hecha por Devnex para ofrecérsela al dueño. **No es el sitio oficial.**

- Demo: https://laserena.devnex.com.ar
- Sitio actual: —

## Documentos
- [Plan de desarrollo](docs/PLAN-DE-DESARROLLO.md)
- [Manual de usuario](docs/MANUAL-DE-USUARIO.md)
- [Propuesta para el dueño](docs/PROPUESTA.md)
- [Créditos de las fotos](CREDITOS.md)

## Probarlo
```bash
cp js/config.ejemplo.js js/config.js   # completar teléfonos y mail
python3 -m http.server 8000
```
Abrir http://localhost:8000. No hace falta instalar nada: es HTML, CSS y JavaScript sin compilación.

## Datos personales
Este repositorio es público: teléfonos y mails van en `js/config.js`, que git ignora. Las fotos son de Wikimedia Commons con licencias libres (ver `CREDITOS.md`).
