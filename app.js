// VERSIÓN NUEVA - MENDOZA COMPLETA - Si ves esto, es la nueva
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
function sacarNombre(orig) {
  let m = orig.toLowerCase();
  let match = m.match(/(?:me llamo|mi nombre es|soy|llamame)\s+([a-záéíóúñ]+)/);
  if (match) { let n = match[1]; return n.charAt(0).toUpperCase() + n.slice(1); }
  return "";
}
const LUGARES = {
  "uspallata": { dpto: "Las Heras", desc: "Valle de Uspallata, a 100 km, montaña, Puente del Inca cerca, cabañas, trekking." },
  "potrerillos": { dpto: "Luján de Cuyo", desc: "Dique Potrerillos, a 70 km, cabañas, kayak, montaña." },
  "cacheuta": { dpto: "Luján de Cuyo", desc: "Termas de Cacheuta, río, montaña." },
  "chacras de coria": { dpto: "Luján de Cuyo", desc: "Plaza, restaurantes, bodegas, muy lindo." },
  "vistalba": { dpto: "Luján de Cuyo", desc: "Viñedos, bodegas boutique, tranquilidad." },
  "agrelo": { dpto: "Luján de Cuyo", desc: "Bodegas famosas, Catena Zapata, viñedos." },
  "maipu": { dpto: "Maipú", desc: "Bodegas, olivares, museos del vino." },
  "maipú": { dpto: "Maipú", desc: "Bodegas, olivares, museos del vino." },
  "ciudad": { dpto: "Capital", desc: "Centro de Mendoza, Plaza Independencia, peatonal." },
  "godoy cruz": { dpto: "Godoy Cruz", desc: "Bodegas urbanas, Palmares." },
  "guaymallen": { dpto: "Guaymallén", desc: "Bodegas, cerca del centro." },
  "las heras": { dpto: "Las Heras", desc: "El Challao, Villavicencio, montañas." },
  "villavicencio": { dpto: "Las Heras", desc: "Reserva natural, hotel histórico." },
  "lujan": { dpto: "Luján de Cuyo", desc: "Tierra del Malbec, bodegas top." },
  "lavalle": { dpto: "Lavalle", desc: "Desierto, campo, tranquilidad." },
  "san martin": { dpto: "San Martín", desc: "Ciudad del Este, bodegas, historia." },
  "junin": { dpto: "Junín", desc: "Bodegas, olivares, este." },
  "rivadavia": { dpto: "Rivadavia", desc: "Bodegas, río Tunuyán." },
  "santa rosa": { dpto: "Santa Rosa", desc: "Campo, zona este." },
  "la paz": { dpto: "La Paz", desc: "Límite con San Luis, campo." },
 