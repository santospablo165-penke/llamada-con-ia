// V101 - TODOS LOS 18 DEPARTAMENTOS DE MENDOZA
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
function tiene(m, ...palabras) { return palabras.some(p => m.includes(p)); }

// 👇 ACÁ ESTÁN TODOS, LOS 18 DEPARTAMENTOS + DISTRITOS
const LUGARES_MENDOZA = {
  // 1. CAPITAL
  "capital": "Centro de Mendoza, Plaza Independencia, peatonal, vida nocturna.",
  "ciudad de mendoza": "Centro, Plaza Independencia, peatonal.",
  // 2. GODOY CRUZ
  "godoy cruz": "Bodegas urbanas, Palmares, ciclovía.",
  // 3. GUAYMALLEN
  "guaymallen": "Bodegas, ferias, cerca del centro.",
  "guaymallén": "Bodegas, ferias, cerca del centro.",
  // 4. LAS HERAS
  "las heras": "El Challao, Villavicencio, Uspallata, Aconcagua.",
  "el challao": "Zona residencial, verde, montaña.",
  "villavicencio": "Reserva natural, hotel histórico.",
  "uspallata": "Valle de Uspallata, a 100 km, montaña, cabañas, trekking.",
  "puente del inca": "Monumento natural, puente de roca.",
  "aconcagua": "La montaña más alta de América, 6962m.",
  "penitentes": "Centro de esquí Los Penitentes, nieve.",
  "las cuevas": "Límite con Chile, Cristo Redentor.",
  "polvaredas": "Pueblo de montaña, Ruta 7.",
  // 5. LUJAN DE CUYO
  "lujan de cuyo": "Tierra del Malbec, bodegas top.",
  "luján de cuyo": "Tierra del Malbec, bodegas top.",
  "lujan": "Tierra del Malbec, bodegas top.",
  "chacras de coria": "Plaza, restaurantes, bodegas.",
  "vistalba": "Viñedos, bodegas boutique.",
  "agrelo": "Bodegas famosas, Catena Zapata.",
  "perdriel": "Bodegas, olivares.",
  "cacheuta": "Termas de Cacheuta, río, montaña.",
  "potrerillos": "Dique Potrerillos, a 70 km, cabañas, kayak.",
  "las compuertas": "Río Mendoza, verde, casas de campo.",
  "el carrizal": "Dique El Carrizal, pesca, camping.",
  // 6. MAIPU
  "maipu": "Bodegas, olivares, museos del vino.",
  "maipú": "Bodegas, olivares, museos del vino.",
  "russell": "Bodegas históricas.",
  "lunlunta": "Bodegas, río Mendoza.",
  "barrancas": "Bodegas, campo.",
  "rodeo del medio": "Casas, bodegas.",
  "coquimbito": "Bodegas, centro de Maipú.",
  "san roque": "Bodegas, zona rural.",
  // 7. LAVALLE
  "lavalle": "Desierto, campo, tranquilidad.",
  "costa de araujo": "Zona rural, campo.",
  "tres de mayo": "Zona rural.",
  // 8. SAN MARTIN
  "san martin": "Ciudad del Este, bodegas, historia.",
  "san martín": "Ciudad del Este, bodegas, historia.",
  "palmira": "Ciudad, bodegas.",
  // 9. JUNIN
  "junin": "Bodegas, olivares, zona este.",
  "junín": "Bodegas, olivares, zona este.",
  // 10. RIVADAVIA
  "rivadavia": "Bodegas, río Tunuyán, ciudad del Este.",
  "los campamentos": "Zona rural de Rivadavia.",
  // 11. SANTA ROSA
  "santa rosa": "Campo, zona este, tranquilidad.",
  "la dormida": "Zona rural este.",
  // 12. LA PAZ
  "la paz": "Límite con San Luis, campo.",
  // 13. TUNUYAN - VALLE DE UCO
  "tunuyan": "Centro del Valle de Uco, Manzano Histórico.",
  "tunuyán": "Centro del Valle de Uco, Manzano Histórico.",
  "vista flores": "Viñedos, bodegas, montaña.",
  "los arboles": "Viñedos, zona rural.",
  // 14. TUPUNGATO - VALLE DE UCO
  "tupungato": "Volcán Tupungato, viñedos a 1200m.",
  "gualtallary": "Los viñedos más altos y famosos del mundo.",
  "cordon del plata": "Viñedos de altura.",
  // 15. SAN CARLOS - VALLE DE UCO
  "san carlos": "La Consulta, Eugenio Bustos, campo y viñedos.",
  "la consulta": "Pueblo histórico, bodegas.",
  "eugenio bustos": "Pueblo, viñedos, tranquilidad.",
  "valle de uco": "Tupungato, Tunuyán, San Carlos. Viñedos de altura.",
  // 16. SAN RAFAEL
  "san rafael": "Cañón del Atuel, Valle Grande, Los Reyunos, aventura.",
  "valle grande": "Río Atuel, rafting, cabañas, cañón.",
  "cañon del atuel": "Cañón, rafting, paisaje increíble.",
  "los reyunos": "Dique Los Reyunos, lago, pesca.",
  "el nihuil": "Dique El Nihuil, lago.",
  // 17. GENERAL ALVEAR
  "general alvear": "Sur, campo, bodegas, tranquilidad.",
  "alvear": "Sur, campo, bodegas.",
  // 18. MALARGUE
  "malargue": "Las Leñas, Payunia, volcanes, aventura.",
  "malargüe": "Las Leñas, Payunia, volcanes, aventura.",
  "las leñas": "Centro de esquí Las Leñas, nieve.",
  "payunia": "Reserva La Payunia, volcanes, guanacos."
};

function limpiarLugar(texto) {
  let s = texto.toLowerCase()
    .replace("necesito", "").replace("quiero", "").replace("alquiler", "").replace("alquilar", "")
    .replace("para", "").replace("en el", "").replace("en la", "").replace("en", "")
    .replace("hotel", "").replace("de", "").replace("un", "").replace("una", "")
    .replace("hola", "").replace("preciosa", "").replace("por favor", "").replace(".", "").replace(",", "").trim();
  return s.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
function linksPara(lugar) {
  let q = encodeURIComponent(lugar + " Mendoza");
  return "<br><br>🏠 <a href='https://www.airbnb.com.ar/s/" + q + "/homes' target='_blank'>Airbnb " + lugar + "</a><br>🏠 <a href='https://www.booking.com/searchresults.es.html?ss=" + q + "' target='_blank'>Booking " + lugar + "</a><br>📍 <a href='https://maps.google.com/?q=" + q + "' target='_blank'>Mapa " + lugar + "</a>";
}

function responder(orig) {
  let m = orig.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  if (tiene(m, "blanco", "sauvignon", "chardonnay", "torront")) { agregar("Blancos: Sauvignon = fresco a limón. Chardonnay = cremoso. Torrontés = a flores.", "ia"); return; }
  if (tiene(m, "malbec")) { agregar("Malbec: rey de Mendoza. Ciruela, mora y chocolate.", "ia"); return; }

  if (tiene(m, "todas") && tiene(m, "localidad", "lugares", "departamento", "distrito")) {
    agregar("Los 18 departamentos son:<br><b>1</b> Capital<br><b>2</b> Godoy Cruz<br><b>3</b> Guaymallén<br><b>4</b> Las Heras<br><b>5</b> Luján de Cuyo<br><b>6</b> Maipú<br><b>7</b> Lavalle<br><b>8</b> San Martín<br><b>9</b> Junín<br><b>10</b> Rivadavia<br><b>11</b> Santa Rosa<br><b>12</b> La Paz<br><b>13</b> Tunuyán<br><b>14</b> Tupungato<br><b>15</b> San Carlos<br><b>16</b> San Rafael<br><b>17</b> General Alvear<br><b>18</b> Malargüe<br><br>Decime cualquiera y te doy alquiler.", "ia"); return;
  }

  // BUSCA EN LA LISTA DE LOS 18 + DISTRITOS
  for (let clave in LUGARES_MENDOZA) {
    let claveNorm = clave.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (m.includes(claveNorm)) {
      let bonito = clave.charAt(0).toUpperCase() + clave.slice(1);
      // Si escribió "Luján de Cuyo", que no lo corte a "Luján"
      if (m.includes("lujan de cuyo")) bonito = "Luján de Cuyo";
      if (m.includes("san martin")) bonito = "San Martín";
      if (m.includes("valle de uco")) bonito = "Valle de Uco";
      if (m.includes("general alvear")) bonito = "General Alvear";
      agregar("<b>" + bonito + "</b> - Mendoza<br>" + LUGARES_MENDOZA[clave] + linksPara(bonito), "ia"); return;
    }
  }

  // SI ES UN LUGAR QUE NO ESTÁ EN LA LISTA, IGUAL DA LINKS - DE LO MÍNIMO A LO MÁXIMO
  if (tiene(m, "alquil", "aloj", "caba", "hotel", "disponibilidad")) {
    let lugar = limpiarLugar(orig);
    if (lugar.length >= 3) {
      agregar("<b>" + lugar + "</b> - Mendoza<br>Alquiler en " + lugar + ", Mendoza. Desde lo más chiquito hasta lo más grande." + linksPara(lugar), "ia"); return;
    }
    agregar("¿Dónde querés alquilar? Decime cualquiera de los 18 departamentos.", "ia"); return;
  }

  // SI ESCRIBE SOLO EL NOMBRE DEL LUGAR
  if (orig.trim().split(" ").length <= 4 && !tiene(m, "hola", "como", "que")) {
    let lugar = limpiarLugar(orig);
    if (lugar.length >= 3) {
      agregar("<b>" + lugar + "</b> - Mendoza<br>Lugar de Mendoza." + linksPara(lugar), "ia"); return;
    }
  }

  agregar("Preguntame: ¿Alquiler en Capital? ¿En San Martín? ¿En Junín? ¿En Santa Rosa? ¿En La Paz? ¿En Malargüe? ¡En cualquiera de los 18!", "ia");
}
