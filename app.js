let nombre = "";
let chat = document.getElementById("chat");
let input = document.getElementById("texto");
function agregar(t, c) {
  let d = document.createElement("div");
  d.className = "msg " + c; d.innerHTML = t;
  chat.appendChild(d); chat.scrollTop = chat.scrollHeight;
}
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    let s = input.selectionStart; let e2 = input.selectionEnd;
    input.value = input.value.substring(0, s) + "\n" + input.value.substring(e2);
    input.selectionStart = input.selectionEnd = s + 1;
    input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 120) + "px";
  }
});
document.getElementById("btnEnviar").addEventListener("click", enviar);
function enviar() {
  let t = input.value.trim(); if (!t) return;
  agregar(t.replace(/\n/g, "<br>"), "yo");
  input.value = ""; input.style.height = "46px"; input.focus();
  setTimeout(() => responder(t), 300);
}
// ESTO ES LO NUEVO: BUSCA POR PEDACITOS, NO EXACTO
function tiene(m, ...palabras) { return palabras.some(p => m.includes(p)); }
function responder(orig) {
  let m = orig.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  let q = (txt) => encodeURIComponent(txt + " Mendoza");
  let links = (txt) => "<br><br>🏠 <a href='https://www.airbnb.com.ar/s/" + q(txt) + "/homes' target='_blank'>Airbnb " + txt + "</a><br>🏠 <a href='https://www.booking.com/searchresults.es.html?ss=" + q(txt) + "' target='_blank'>Booking " + txt + "</a><br>📍 <a href='https://maps.google.com/?q=" + q(txt) + "' target='_blank'>Mapa " + txt + "</a>";

  // USPALLATA - ACEPTA ERRORES: uspallata, uspallata, uspa, etc
  if (tiene(m, "uspallata", "uspallata", "uspa", "uspall")) {
    agregar("<b>Uspallata</b> - Las Heras<br>Valle de Uspallata, a 100 km, montaña, Puente del Inca cerca, cabañas, trekking." + links("Uspallata"), "ia"); return;
  }
  if (tiene(m, "potrerillos", "potre")) {
    agregar("<b>Potrerillos</b> - Luján de Cuyo<br>Dique Potrerillos, a 70 km, cabañas, kayak, montaña." + links("Potrerillos"), "ia"); return;
  }
  if (tiene(m, "cacheuta")) { agregar("<b>Cacheuta</b> - Luján de Cuyo<br>Termas de Cacheuta, río, montaña." + links("Cacheuta"), "ia"); return; }
  if (tiene(m, "chacras")) { agregar("<b>Chacras de Coria</b> - Luján de Cuyo<br>Plaza, restaurantes, bodegas." + links("Chacras de Coria"), "ia"); return; }
  if (tiene(m, "maipu", "maipu")) { agregar("<b>Maipú</b><br>Bodegas, olivares, museos del vino." + links("Maipú"), "ia"); return; }
  if (tiene(m, "san rafael", "rafael")) { agregar("<b>San Rafael</b><br>Cañón del Atuel, Valle Grande, Los Reyunos, aventura." + links("San Rafael"), "ia"); return; }
  if (tiene(m, "malargue", "malargue", "leñas", "lenas")) { agregar("<b>Malargüe - Las Leñas</b><br>Centro de esquí, Payunia, volcanes." + links("Las Leñas"), "ia"); return; }
  if (tiene(m, "uco", "tupungato", "tunuyan", "san carlos", "gualtallary", "consulta")) {
    agregar("<b>Valle de Uco</b><br>Tupungato, Tunuyán, San Carlos. Viñedos de altura." + links("Valle de Uco"), "ia"); return;
  }
  if (tiene(m, "aconcagua", "puente del inca", "penitentes")) { agregar("<b>Alta Montaña</b><br>Aconcagua, Puente del Inca, Penitentes." + links("Aconcagua"), "ia"); return; }
  if (tiene(m, "lujan", "godoy", "guaymallen", "las heras", "ciudad", "san martin", "junin", "rivadavia")) {
    agregar("Ese es un departamento de Mendoza. Decime cuál exacto y te doy links. Por ejemplo: <b>Uspallata, Chacras de Coria, San Rafael</b>", "ia"); return;
  }
  if (tiene(m, "todas", "localidad", "departamento")) {
    agregar("Mendoza tiene 18 departamentos: Capital, Godoy Cruz, Guaymallén, Las Heras, Luján de Cuyo, Maipú, Lavalle, San Martín, Junín, Rivadavia, Santa Rosa, La Paz, Tunuyán, Tupungato, San Carlos, San Rafael, General Alvear, Malargüe. Decime uno.", "ia"); return;
  }
  if (tiene(m, "alquil", "aloj", "caba", "hotel", "disponibilidad")) {
    agregar("¿Dónde querés alquilar? Decime el lugar, por ejemplo: <b>Uspallata</b>", "ia"); return;
  }
  if (tiene(m, "blanco", "sauvignon", "chardonnay")) { agregar("Blancos: Sauvignon = fresco a limón. Chardonnay = cremoso. Torrontés = a flores.", "ia"); return; }
  if (tiene(m, "malbec")) { agregar("Malbec: rey de Mendoza. Ciruela, mora y chocolate.", "ia"); return; }
  agregar("Preguntame: ¿Uspallata? ¿San Rafael? ¿Potrerillos? ¿Todas las localidades?", "ia");
}