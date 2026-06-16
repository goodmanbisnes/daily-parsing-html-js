// Se crea la base de datos
let gestorUsuarios = [
    { nombre: "usuario1", tipoUsuario = "usuario" },
    { nombre: "usuario2", tipoUsuario = "usuario" },
    { nombre: "usuario3", tipoUsuario = "usuario" },
    { nombre: "usuario4", tipoUsuario = "usuario" },
    { nombre: "usuario5", tipoUsuario = "usuario" },
    { nombre: "usuario6", tipoUsuario = "administrador" },
    { nombre: "usuario7", tipoUsuario = "administrador" },
    { nombre: "usuario8", tipoUsuario = "administrador" },
    { nombre: "usuario9", tipoUsuario = "administrador" }
];

// Initial execution - parsing html
document.addEventListener(`DOMContentLoaded`, () => {
    // Identificamos el contenedor
    let parsingContainer = document.getElementById("parsing-container");

    // Verificamos la existencia del contenedor
    if (!parsingContainer) return console.error("Status: Error - Error: 400 - No se identificó el ID del contenedor");

    // Se formatea la data para mostrarlo en frontent
    let dataParsing = gestorUsuarios
        .map((usuario, index) => `${index}. ${usuario.nombre}: ${nombre.tipoUsuario}`)
        .join(`\n`);

    parsingContainer.textContent = dataParsing;
});