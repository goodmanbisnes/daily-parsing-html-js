// day 7 - parsing html
// base de datos - gestor de usuarios

let gestorUsuarios = [
    { nombre: "usuario1", tipoUsuario: "usuario" },
    { nombre: "usuario2", tipoUsuario: "usuario" },
    { nombre: "usuario3", tipoUsuario: "usuario" },
    { nombre: "usuario4", tipoUsuario: "administrador" },
    { nombre: "usuario5", tipoUsuario: "usuario" },
    { nombre: "usuario6", tipoUsuario: "administrador" }
]

// parsing html
document.addEventListener('DOMContentLoaded', () => {
    // Se obtiene el contenedor de parsing html
    let parsingContainer = document.getElementById("parsing-container");

    // Se confirma la identificacion del contenedor
    if (!parsingContainer) return console.error("status: error - error: 404 - No se identifico el contenedor con su ID");

    // Se formatea la data 
    let dataParsing = gestorUsuarios
        .map((usuario, index) => `${index + 1}. ${usuario.nombre}: ${usuario.tipoUsuario}`)
        .join(`\n`);

    // Se coloca la informacion en los contenedores
    parsingContainer.textContent = dataParsing;

})