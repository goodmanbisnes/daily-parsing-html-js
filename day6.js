// day 6 - parsing html
// gestor de usuarios

let gestorUsuarios = [
    { nombre: "usuario1", tipoUsuario: "usuario" },
    { nombre: "usuario2", tipoUsuario: "usuario" },
    { nombre: "usuario3", tipoUsuario: "usuario" },
    { nombre: "usuario4", tipoUsuario: "usuario" },
    { nombre: "usuario5", tipoUsuario: "usuario" },
    { nombre: "usuario6", tipoUsuario: "administrador" },
    { nombre: "usuario7", tipoUsuario: "administrador" },
    { nombre: "usuario8", tipoUsuario: "administrador" },
    { nombre: "usuario9", tipoUsuario: "usuario" }
];

// parsing html
document.addEventListener(`DOMContentLoaded`, () => {
    // Identificar contenedor
    let parsingContainer = document.getElementById("parsing-data");

    // Verificar contenedor parsing-data
    if (!parsingContainer) return console.log("status: error - error:400 - No se identificó el ID del contenedor");

    // Se le da formato a la data 
    let parsingData = gestorUsuarios
        .map((usuario, index) => `${index}. ${usuario.nombre}: ${usuario.tipoUsuario}`)
        .join(`\n`);

    // Insertar data 
    parsingContainer.textContent = parsingData;

});