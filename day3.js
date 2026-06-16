// day 3 - parsing html

// Crear base de datos 
let gestorUsuarios = [
    { nombre: "usuario1", tipoUsuario: "usuario" },
    { nombre: "usuario2", tipoUsuario: "usuario" },
    { nombre: "usuario3", tipoUsuario: "usuario" },
    { nombre: "usuario4", tipoUsuario: "usuario" },
    { nombre: "usuario5", tipoUsuario: "usuario" },
    { nombre: "usuario6", tipoUsuario: "usuario" },
    { nombre: "usuario7", tipoUsuario: "administrador" },
    { nombre: "usuario8", tipoUsuario: "administrador" },
    { nombre: "usuario9", tipoUsuario: "usuario" }
];

// Set up of parsing html 
document.addEventListener(`DOMContentLoaded`, () => {
    // Se identifica el contenedor 
    let parsingContainer = document.getElementById("parsing-container");

    // Verificación del parsing container
    if (!parsingContainer) return console.error("Status: Error - Error: 400 - No se identificó el ID del contenedor");

    // Se formatea la data
    let parsingData = gestorUsuarios
        .map((usuario, index) => `${index}. ${usuario.nombre}: ${usuario.tipoUsuario}`)
        .join(`\n`);

    parsingContainer.textContent = parsingData;
});