// function preparar_cafe(tipoCafe) {
//     if (tipoCafe === "espresso") {
//         return "Has seleccionado un café espresso. ¡Preparando tu bebida!";
//     } else if (tipoCafe === "americano") {
//         return "Has seleccionado un café americano. ¡Preparando tu bebida!";
//     } else {
//         return "Tipo de café no reconocido. Por favor, elige entre 'espresso' o 'americano'.";
//     }
// }

// // Solicita al usuario que elija un tipo de café
// let seleccion = prompt("Bienvenido, elige qué tipo de café quieres consumir: espresso o americano");

// // Muestra el mensaje correspondiente
// alert(preparar_cafe(seleccion));

const preparar_cafe = (tipoCafe) => {
    if (tipoCafe === "espresso") {
        return "Has seleccionado un café espresso. ¡Preparando tu bebida!";
    } else if (tipoCafe === "americano") {
        return "Has seleccionado un café americano. ¡Preparando tu bebida!";
    } else {
        return "Tipo de café no reconocido. Por favor, elige entre 'espresso' o 'americano'.";
    }
};

// Solicita al usuario que elija un tipo de café
let seleccion = prompt("Bienvenido, elige qué tipo de café quieres consumir: espresso o americano");

// Muestra el mensaje correspondiente
alert(preparar_cafe(seleccion));