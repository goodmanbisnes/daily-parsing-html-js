// day8 - parsing html

// gestor de usuarios

let gestorUsuarios = [
    { nombre: "usuario1", tipoUsuario: "usuario" },
    { nombre: "usuario2", tipoUsuario: "usuario" },
    { nombre: "usuario3", tipoUsuario: "usuario" },
    { nombre: "usuario4", tipoUsuario: "usuario" },
    { nombre: "usuario5", tipoUsuario: "usuario" },
    { nombre: "usuario6", tipoUsuario: "administracion" },
    { nombre: "usuario7", tipoUsuario: "usuario" },
    { nombre: "usuario8", tipoUsuario: "administracion" },
    { nombre: "usuario9", tipoUsuario: "usuario" },
]


// se activa el parsing html
document.addEventListener('DOMContentLoaded', () => {
    // se identifiica el id del contenedor 
    let parsingContainer = document.getElementById("parsing-html");

    // verificamos que se identifico el contenedor
    if (!parsingContainer) return console.warning("status: error - error: 404 - No se identificó el id del contenedor");

    // se obtiene la data para parsing html
    let dataParsing = gestorUsuarios
        .map((usuario, index) =>
            `${index + 1}. ${usuario.nombre}: ${usuario.tipoUsuario}`
        )
        .join(`\n`);

    // Se inserta la informacion
    parsingContainer.textContent = dataParsing;

})



