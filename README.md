# Simulacro tipo Saber · Grado 10°

Sitio web estático (HTML + CSS + JavaScript, sin servidor ni base de datos) con:

- 30 preguntas en 5 áreas: Lectura Crítica, Matemáticas, Ciencias Naturales, Sociales y Ciudadanas, Inglés.
- Temporizador, mapa de preguntas, preguntas marcadas y guardado automático del avance.
- Resultados inmediatos: puntaje global (/500), puntaje y nivel por área, fortalezas y debilidades por competencia.
- Plan de estudio personalizado y revisión de cada respuesta con explicación.
- Botón para imprimir o guardar los resultados en PDF.
- (Opcional) envío automático de cada resultado a una hoja de Google Sheets para el docente.

## Estructura

```
cuestionario-saber-10/
├── index.html              ← página principal
├── css/estilos.css         ← diseño
├── js/config.js            ← tiempo, título, URL de Google Sheets
├── js/preguntas.js         ← banco de preguntas, niveles y recomendaciones (edítelo aquí)
├── js/app.js               ← lógica (no necesita modificarse)
└── google-apps-script.gs   ← código para recibir resultados en Google Sheets
```

## Probarlo en su computador

Haga doble clic en `index.html`; se abre en el navegador y funciona sin internet.

## Agregar o cambiar preguntas

En `js/preguntas.js`, copie un bloque dentro de `PREGUNTAS`:

```js
{ area: "matematicas", competencia: "formulacion",
  enunciado: "¿Cuánto es 2 + 2?",
  opciones: ["4", "3", "5", "22"], correcta: 0,
  explicacion: "2 + 2 = 4." },
```

- `area`: `lectura`, `matematicas`, `naturales`, `sociales` o `ingles`.
- `competencia`: una de las definidas en `AREAS` de ese mismo archivo.
- `correcta`: posición de la respuesta correcta (0 = primera). El orden se mezcla al mostrarse.
- `contexto` (opcional): clave de un texto en `CONTEXTOS`, para preguntas que comparten una lectura.

## Recibir los resultados en Google Sheets (opcional)

1. Cree una hoja nueva en Google Sheets.
2. **Extensiones → Apps Script**, pegue el contenido de `google-apps-script.gs` y guarde.
3. **Implementar → Nueva implementación → Aplicación web**. Ejecutar como: *Yo*. Acceso: *Cualquier usuario*.
4. Copie la URL que termina en `/exec` y péguela en `js/config.js`:
   ```js
   URL_GOOGLE_SHEETS: "https://script.google.com/macros/s/XXXX/exec"
   ```
5. Vuelva a publicar el sitio. Cada estudiante que termine aparecerá como una fila en la pestaña **Resultados**.

## Publicarlo gratis en internet

### Opción 1 – Netlify Drop (la más fácil, 2 minutos)
1. Entre a https://app.netlify.com/drop
2. Arrastre la carpeta `cuestionario-saber-10` completa a la página.
3. Obtiene un enlace tipo `https://nombre-aleatorio.netlify.app`. Cree una cuenta gratuita para que no expire y para cambiar el nombre (Site settings → Change site name).

### Opción 2 – GitHub Pages (recomendada a largo plazo)
1. Cree una cuenta en https://github.com y un repositorio público, por ejemplo `simulacro-saber`.
2. **Add file → Upload files** y suba el *contenido* de la carpeta (index.html, css/, js/...).
3. **Settings → Pages → Branch: main / (root) → Save**.
4. En 1–2 minutos queda en `https://SU-USUARIO.github.io/simulacro-saber/`.
5. Para actualizar preguntas, edite `js/preguntas.js` directamente en GitHub.

### Otras alternativas gratuitas
- **Cloudflare Pages** (https://pages.cloudflare.com) – sube la carpeta o conecta GitHub.
- **Vercel** (https://vercel.com) – conecta el repositorio de GitHub.
- **Google Sites** no sirve para este proyecto (no permite JavaScript propio).

> Comparta el enlace con los estudiantes por WhatsApp, Classroom o un código QR.

## Notas

- Los puntajes y niveles son aproximaciones con fines formativos; no son resultados oficiales.
- Puntaje global = promedio ponderado ×5 (Lectura, Matemáticas, Naturales y Sociales pesan 3; Inglés pesa 1).
- Los niveles se ajustan en `AREAS[...].cortes` dentro de `js/preguntas.js`.
