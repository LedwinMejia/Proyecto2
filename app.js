// Proyecto 2: Cambiador de Fondo y Texto
// Objetivo: Crear una página HTML con un título y un botón. Al hacer clic en el botón,
// el color de fondo de la página debe cambiar aleatoriamente y el texto del título debe
// alternar entre dos mensajes.
// Pasos:
// 1. Crea un archivo HTML con:
// Un título <h1> con un ID (por ejemplo, tituloPrincipal ).
// Un botón <button> con un ID (por ejemplo, cambiarFondoBtn ).
// 2. En tu archivo JavaScript (enlazado al HTML):
// Selecciona el <h1> y el <button> usando document.getElementById() .
// Agrega un "escuchador de eventos" ( addEventListener ) al botón para
// detectar cuándo se hace clic en él (esto se verá más en detalle, pero
// por ahora puedes usar miBoton.onclick = function() { /* tu código */
// }; ).
// Dentro de la función que se ejecuta al hacer clic:
// Genera un color hexadecimal aleatorio (busca cómo hacerlo en
// JavaScript, es un buen ejercicio).
// Modifica el background-color del <body> usando
// document.body.style.backgroundColor = colorAleatorio; .
// Alterna el textContent del <h1> entre dos mensajes usando una
// variable auxiliar y una condición if / else .

let button = document.getElementById("change_color");
let title = document.getElementById("title_1");


title.textContent = "Hola mundo!";

// styling the button
button.style.width = "80px"
button.style.height = "80px"

button.textContent = "Cambiar color"


let different_name = true;
button.onclick = function() {
    let randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = randomColor;
    
    if (different_name) {
        title.textContent = "¡Has cambiado el color!";
    } else {
        title.textContent = "Hola mundo!";
    }
    different_name = !different_name;
}
