/**
 * RECEPTOR DE RESULTADOS EN GOOGLE SHEETS (opcional)
 * --------------------------------------------------
 * 1. Cree una hoja de cálculo nueva en Google Sheets.
 * 2. Menú Extensiones → Apps Script. Borre el contenido y pegue este archivo.
 * 3. Guarde. Clic en "Implementar" → "Nueva implementación" → tipo "Aplicación web".
 *      - Ejecutar como: Yo
 *      - Quién tiene acceso: Cualquier usuario
 * 4. Autorice los permisos y copie la URL que termina en /exec.
 * 5. Pegue esa URL en js/config.js → URL_GOOGLE_SHEETS.
 */

const ENCABEZADOS = [
  "Fecha", "Nombre", "Documento", "Grupo", "Institución", "Minutos",
  "Puntaje global (/500)", "Correctas", "Total",
  "Lectura Crítica", "Nivel LC",
  "Matemáticas", "Nivel MAT",
  "Ciencias Naturales", "Nivel CN",
  "Sociales y Ciudadanas", "Nivel SC",
  "Inglés", "Nivel ING",
  "Respuestas (* = incorrecta)"
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const hoja = libro.getSheetByName("Resultados") || libro.insertSheet("Resultados");
    if (hoja.getLastRow() === 0) {
      hoja.appendRow(ENCABEZADOS);
      hoja.getRange(1, 1, 1, ENCABEZADOS.length).setFontWeight("bold").setBackground("#dbe4ff");
      hoja.setFrozenRows(1);
    }

    const d = JSON.parse(e.postData.contents);
    const a = d.areas || {};
    const area = (k) => [a[k] ? a[k].puntaje : "", a[k] ? a[k].nivel : ""];

    hoja.appendRow([
      new Date(d.fecha), d.nombre, d.documento, d.grupo, d.institucion, d.minutos,
      d.global, d.correctas, d.total,
      ...area("lectura"), ...area("matematicas"), ...area("naturales"),
      ...area("sociales"), ...area("ingles"),
      d.respuestas
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
