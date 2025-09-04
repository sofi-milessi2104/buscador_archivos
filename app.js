async function mostrarUsuarios() {
    try {
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/users');
        const usuarios = await respuesta.json();
        const contenedor = document.getElementById("Lista_usuarios");
        contenedor.innerHTML = crearcards(usuarios);
        console.log(usuarios);
    } catch (error) {
        console.error("error al obtener usuarios: " + error);
    }
}

function crearcards(usuarios) {
    let contenido = "";
    for (let i = 0; i < usuarios.length; i++) {
        contenido += `
        <div class="card">
            <div class="card-body">
                <h5 class="card-title">Usuario: </h5>
                <p class="card-text">Nombre: ${usuarios[i].name}</p>
                <p class="card-text">Email: ${usuarios[i].email}</p>
            </div>
        </div>
        `;
    }
    return contenido;
}

mostrarUsuarios();





