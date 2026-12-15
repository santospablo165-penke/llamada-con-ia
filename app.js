let nombre = "";
let chat = document.getElementById("chat");
let input = document.getElementById("texto");

function agregar(t, c) {
  let d = document.createElement("div");
  d.className = "msg " + c;
  d.innerHTML = t;
  chat.appendChild(d);
  chat.scrollTop = chat.scrollHeight;
}

// ENTER = BAJAR, NO ENVIAR
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    let s = input.selectionStart;
    let e2 = input.selectionEnd;
    input.value = input.value.substring(0, s) + "\n" + input.value.substring(e2);
    input.selectionStart = input.selectionEnd = s + 1;
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 120) + "px";
  }
});

// SOLO EL BOTON ➤ ENVIA
document.getElementById("btnEnviar").addEventListener("click", enviar);

function enviar() {
  let t = input.value.trim();
  if (!t) return;
  agregar(t.replace(/\n/g, "<br>"), "yo");
  input.value = "";
  input.style.height = "46px";
  input.focus();
  setTimeout(() => responder(t), 300);
}

function sacarNombre(orig) {
  let m = orig.toLowerCase();
  let match = m.match(/(?:me llamo|mi nombre es|soy|llamame)\s+([a-záéíóúñ]+)/);
  if (match) {
    let n = match[1];
    return n.charAt(0).toUpperCase() + n.slice(1);
  }
  return "";
}

function responder(orig) {
  let m = orig.toLowerCase();

  let posibleNombre = sacarNombre(orig);
  if (posibleNombre && posibleNombre != "Hola" && !m.includes("alquil") && !m.includes("uco") && !m.includes("potrerillos")) {
    nombre = posibleNombre;
    agregar("Mucho gusto " + nombre + "! Preguntame lo que quieras.", "ia");
    return;
  }

  if (m.includes("link") || m.includes("pagina") || m.includes("página") || m.includes("diversa") || m.includes("formas") || m.includes("donde puedo")) {
    agregar("Acá tenés links para alquilar y para ir:<br><br>🏠 <b>Para alquilar:</b><br>• <a href='https://www.airbnb.com.ar/s/Valle-de-Uco--Mendoza/homes' target='_blank'>Airbnb Valle de Uco</a><br>• <a href='https://www.airbnb.com.ar/s/Potrerillos--Mendoza/homes' target='_blank'>Airbnb Potrerillos</a><br>• <a href='https://www.booking.com/searchresults.es.html?ss=Valle+de+Uco' target='_blank'>Booking Valle de Uco</a><br>• <a href='https://www.booking.com/searchresults.es.html?ss=Potrerillos' target='_blank'>Booking Potrerillos</a><br><br>📍 <b>Para ir:</b><br>• <a href='https://maps.google.com/?q=Valle+de+Uco+Mendoza' target='_blank'>Mapa Valle de Uco</a><br>• <a href='https://maps.google.com/?q=Potrerillos+Mendoza' target='_blank'>Mapa Potrerillos</a>", "ia");
    return;
  }

  if (m.includes("blanco") || m.includes("sauvignon") || m.includes("chardonnay") || m.includes("torront")) {
    agregar("Blancos:<br><b>Sauvignon Blanc:</b> fresco, ácido, a limón.<br><b>Chardonnay:</b> cremoso, a manzana y manteca.<br><b>Torrontés:</b> argentino, a flores y durazno.", "ia");
    return;
  }
  if (m.includes("malbec")) { agregar("Malbec: rey de Mendoza. Oscuro, ciruela, mora y chocolate. Suave.", "ia"); return; }
  if (m.includes("cabernet")) { agregar("Cabernet: fuerte, seco, a pimiento y cassis.", "ia"); return; }
  if (m.includes("syrah")) { agregar("Syrah: especiado, pimienta negra, frutos negros.", "ia"); return; }

  if (m.includes("uco")) {
    agregar("Valle de Uco: Tupungato, Tunuyán, San Carlos. Lodges entre viñedos.<br><br><a href='https://www.airbnb.com.ar/s/Valle-de-Uco--Mendoza/homes' target='_blank'>🏠 Airbnb Valle de Uco</a><br><a href='https://www.booking.com/searchresults.es.html?ss=Valle+de+Uco' target='_blank'>🏠 Booking Valle de Uco</a><br><a href='https://maps.google.com/?q=Valle+de+Uco+Mendoza' target='_blank'>📍 Mapa Valle de Uco</a>", "ia");
    return;
  }
  if (m.includes("potrerillos")) {
    agregar("Potrerillos a 70 km de Ciudad, Ruta 82. Cabañas vista al dique.<br><br><a href='https://www.airbnb.com.ar/s/Potrerillos--Mendoza/homes' target='_blank'>🏠 Airbnb Potrerillos</a><br><a href='https://www.booking.com/searchresults.es.html?ss=Potrerillos' target='_blank'>🏠 Booking Potrerillos</a><br><a href='https://maps.google.com/?q=Potrerillos+Mendoza' target='_blank'>📍 Mapa Potrerillos</a>", "ia");
    return;
  }
  if (m.includes("alquil") || m.includes("aloj") || m.includes("caba")) {
    agregar("¿Dónde querés alquilar?<br><b>Potrerillos, Valle de Uco o Maipú?</b> Decime uno y te doy los links de Airbnb, Booking y Maps de ese lugar.", "ia");
    return;
  }

  agregar("Preguntame: ¿links para alquilar? ¿Valle de Uco? ¿Potrerillos? ¿Vino blanco o tinto?", "ia");
}