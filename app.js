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

// BASE DE DATOS COMPLETA DE MENDOZA
const LUGARES = {
  // CAPITAL Y GRAN MENDOZA
  "ciudad": { dpto: "Capital", desc: "Centro de Mendoza, Plaza Independencia, peatonal, vida nocturna." },
  "godoy cruz": { dpto: "Godoy Cruz", desc: "Bodegas urbanas, Paseo Palmares, ciclovía." },
  "guaymallen": { dpto: "Guaymallén", desc: "Bodegas, ferias, cerca del centro." },
  "guaymallén": { dpto: "Guaymallén", desc: "Bodegas, ferias, cerca del centro." },
  "las heras": { dpto: "Las Heras", desc: "El Challao, Villavicencio, montañas." },
  "el challao": { dpto: "Las Heras", desc: "Zona residencial, verde, cerca de la montaña." },
  "villavicencio": { dpto: "Las Heras", desc: "Reserva natural, hotel histórico, aguas termales." },
  // LUJAN DE CUYO
  "lujan": { dpto: "Luján de Cuyo", desc: "Tierra del Malbec, bodegas top." },
  "luján": { dpto: "Luján de Cuyo", desc: "Tierra del Malbec, bodegas top." },
  "chacras de coria": { dpto: "Luján de Cuyo", desc: "Plaza, restaurantes, bodegas, muy lindo." },
  "vistalba": { dpto: "Luján de Cuyo", desc: "Viñedos, bodegas boutique, tranquilidad." },
  "agrelo": { dpto: "Luján de Cuyo", desc: "Bodegas famosas, Catena Zapata, viñedos." },
  "perdriel": { dpto: "Luján de Cuyo", desc: "Bodegas, olivares, zona rural." },
  "las compuertas": { dpto: "Luján de Cuyo", desc: "Río Mendoza, verde, casas de campo." },
  "mayor drummond": { dpto: "Luján de Cuyo", desc: "Residencial, cerca de Chacras." },
  "cacheuta": { dpto: "Luján de Cuyo", desc: "Termas de Cacheuta, río, montaña." },
  "potrerillos": { dpto: "Luján de Cuyo", desc: "Dique Potrerillos, a 70 km, cabañas, kayak, montaña." },
  "el carrizal": { dpto: "Luján de Cuyo", desc: "Dique El Carrizal, pesca, camping." },
  "el salto": { dpto: "Luján de Cuyo", desc: "Potrerillos, río, naturaleza." },
  // MAIPU
  "maipu": { dpto: "Maipú", desc: "Bodegas, olivares, museos del vino." },
  "maipú": { dpto: "Maipú", desc: "Bodegas, olivares, museos del vino." },
  "russell": { dpto: "Maipú", desc: "Bodegas históricas, zona rural." },
  "lunlunta": { dpto: "Maipú", desc: "Bodegas, río Mendoza." },
  "barrancas": { dpto: "Maipú", desc: "Bodegas, campo." },
  "fray luis beltran": { dpto: "Maipú", desc: "Zona rural, bodegas." },
  "rodeo del medio": { dpto: "Maipú", desc: "Casas, bodegas, cerca de ciudad." },
  "san roque": { dpto: "Maipú", desc: "Bodegas, zona rural." },
  "coquimbito": { dpto: "Maipú", desc: "Bodegas, centro de Maipú." },
  // LAVALLE
  "lavalle": { dpto: "Lavalle", desc: "Desierto, campo, tranquilidad." },
  "costa de araujo": { dpto: "Lavalle", desc: "Zona rural, campo." },
  "tres de mayo": { dpto: "Lavalle", desc: "Zona rural." },
  // ESTE
  "san martin": { dpto: "San Martín", desc: "Ciudad del Este, bodegas, historia." },
  "san martín": { dpto: "San Martín", desc: "Ciudad del Este, bodegas, historia." },
  "junin": { dpto: "Junín", desc: "Bodegas, olivares, zona este." },
  "junín": { dpto: "Junín", desc: "Bodegas, olivares, zona este." },
  "rivadavia": { dpto: "Rivadavia", desc: "Bodegas, río Tunuyán." },
  "santa rosa": { dpto: "Santa Rosa", desc: "Campo, zona este." },
  "la paz": { dpto: "La Paz", desc: "Límite con San Luis, campo." },
  "la dormida": { dpto: "Santa Rosa", desc: "Zona rural este." },
  "palmira": { dpto: "San Martín", desc: "Ciudad, bodegas." },
  // VALLE DE UCO
  "valle de uco": { dpto: "Valle de Uco", desc: "Tupungato, Tunuyán, San Carlos. Viñedos de altura, los mejores vinos." },
  "uco": { dpto: "Valle de Uco", desc: "Tupungato, Tunuyán, San Carlos. Viñedos de altura." },
  "tupungato": { dpto: "Tupungato", desc: "Vol
