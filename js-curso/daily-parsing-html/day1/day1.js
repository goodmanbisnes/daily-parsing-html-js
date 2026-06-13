// Base de datos gestor de usuarios 
let gestorUsuarios = [
    { nombre: "usuario1", tipoUsuario: "usuario" },
    { nombre: "usuario2", tipoUsuario: "usuario" },
    { nombre: "usuario3", tipoUsuario: "administrador" },
    { nombre: "usuario4", tipoUsuario: "usuario" },
    { nombre: "usuario5", tipoUsuario: "usuario" },
    { nombre: "usuario6", tipoUsuario: "administrador" },
    { nombre: "usuario7", tipoUsuario: "usuario" },
    { nombre: "usuario8", tipoUsuario: "usuario" }
];

// Initial execution - Parsing HTML
document.addEventListener(`DOMContentLoaded`, () => {
    // Inicializar contenedor 
    let parsingContainer = document.getElementById("parsing-html");

    // Verificar existencia de contenedor
    if (!parsingContainer) return console.warn("Status: Error - Error: 400 - No se identificó el ID del contenedor");

    // Se formatea la data
    let parsinData = gestorUsuarios
        .map((usuario, index) => `${index}. ${usuario.nombre}: ${usuario.tipoUsuario}`)
        .join(`\n`);

    parsingContainer.textContent = parsinData;
});


