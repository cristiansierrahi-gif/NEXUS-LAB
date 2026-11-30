//Login - Video El profe Tech

function login() {

    //const crea la variable, usuario es variable, documento es que analiza todo el documento buscando por medio del
    //getElementById el ID que nosotros le indicamos y por ultimo value lee lo que esta escrito dentro del input y lo trae
    const inputUsuario = document.getElementById("usuario");
    const inputContraseña = document.getElementById("contraseña");

    const usuario = inputUsuario.value.trim();
    const contraseña = inputContraseña.value;


    // Limpia marcas previas antes de validar
    inputUsuario.classList.remove("border-red-500", "ring-2", "ring-red-500/20");
    inputContraseña.classList.remove("border-red-500", "ring-2", "ring-red-500/20");



    //Entra a una condicon donde lo que escriba el usuario debe ser igual a lo que esta aca para que le permita el ingreso
    if (usuario == "Cristian" && contraseña == "1234") {

        //sessionStorage.setItem(clave, valor) guarda datos temporales en el navegador del usuario solo mientras dure la pestaña abierta.

        //sessionStorage.setItem("auth", "true"): Guarda una bandera con la clave "auth" y el valor "true" para indicar que el usuario inició sesión (en sessionStorage todo se guarda como texto/string).
        sessionStorage.setItem("auth", "true");

        //sessionStorage.setItem("nombre", usuario): Guarda el nombre ingresado por el usuario bajo la clave "nombre" (tomando el valor de la variable usuario).
        sessionStorage.setItem("nombre", usuario);

        //Establece que la entrada si el usuario es valido debe ingresar a la dirección que nosotros le demos
        window.location.href = "index.html";

    }

    else {
        inputUsuario.classList.add("border-red-500", "ring-2", "ring-red-500/20");
        inputContraseña.classList.add("border-red-500", "ring-2", "ring-red-500/20");
    }
}

function saludo() {
    document.addEventListener("DOMContentLoaded", () => {
        const auth = sessionStorage.getItem("auth");
        const nombreGuardado = sessionStorage.getItem("nombre");
        const h2Nombre = document.getElementById("saludoUsuario");

        if (auth !== "true") {
            window,location.href = "login.html";
            return;
        }
        if (h2Nombre && nombreGuardado) {
            h2Nombre.textContent = "¡BIENVENIDO, ${nombreGuardado}!"
        }
    });
