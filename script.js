let espacio = " ";

/* FUNCION 1 */
function unirMensajes(mensaje1, mensaje2) {
    return mensaje1 + espacio + mensaje2 
}

/* FUNCION 2 */
function QuitarManzanas(ManzanasInciales, ManzanasPerdidas) {
    return ManzanasInciales-ManzanasPerdidas
}

/* FUNCION 3 */
function RepartirDinero(Dinero, Personas) {
    return Dinero/Personas
}

/* ----------------------------------------- */

let mensaje1 = "Hola";
let mensaje2 = "mundo!";

console.log(unirMensajes(mensaje1, mensaje2));

/* ----------------------------------------- */

let nombre3 = "Lucía";
let ManzanasIniciales = 50;
let ManzanasPerdidos= 15;

console.log(QuitarManzanas(ManzanasIniciales, ManzanasPerdidos));

/* ----------------------------------------- */

let Dinero = 100;
let Personas = 5;

console.log(RepartirDinero(Dinero, Personas));