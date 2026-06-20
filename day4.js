// day 4 - parsing html
// Gestor de datos 
let gestorUsuarios = [
    { nombre: "usuario1", tipoUsuario: "usuario" },
    { nombre: "usuario2", tipoUsuario: "usuario" },
    { nombre: "usuario3", tipoUsuario: "usuario" },
    { nombre: "usuario4", tipoUsuario: "usuario" },
    { nombre: "usuario5", tipoUsuario: "usuario" },
    { nombre: "usuario6", tipoUsuario: "administrador" },
    { nombre: "usuario7", tipoUsuario: "administrador" }
];


// pasing html - initial execution
document.addEventListener(`DOMContentLoaded`, () => {
    // identificamos el contenedor
    let parsingContainer = document.getElementById("parsing-cointainer");

    // verificamos el ID del contenedor 
    if (!parsingContainer) return console.error("Status: Error - Error: 400 - No de identificó el ID del contenedor");

    // se le da formato a la consulta de la base de datos 
    let parsingData = gestorUsuarios
        .map((usuario, index) => `${index}. ${usuario.nombre}: ${usuario.tipoUsuario}`)
        .join(`\n`);

    // se inserta la data en el contenedor 
    parsingContainer.textContent = parsingData;
    console.log(parsingData);
});