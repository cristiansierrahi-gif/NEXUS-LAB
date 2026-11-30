// Login - Video El profe Tech
function login(event) {
    if (event) event.preventDefault();

    const inputUsuario = document.getElementById("usuario");
    const inputContraseña = document.getElementById("contraseña");

    if (!inputUsuario || !inputContraseña) return;

    const usuario = inputUsuario.value.trim();
    const contraseña = inputContraseña.value;

    // Limpia marcas previas antes de validar
    inputUsuario.classList.remove("border-red-500", "ring-2", "ring-red-500/20");
    inputContraseña.classList.remove("border-red-500", "ring-2", "ring-red-500/20");

    if (usuario === "Cristian" && contraseña === "1234") {
        sessionStorage.setItem("auth", "true");
        sessionStorage.setItem("nombre", usuario);
        window.location.href = "index.html";
    } else {
        inputUsuario.classList.add("border-red-500", "ring-2", "ring-red-500/20");
        inputContraseña.classList.add("border-red-500", "ring-2", "ring-red-500/20");
    }
}

function saludo() {
    // Solo proteger si estamos en index.html (o si existe el elemento del saludo)
    const spanUsuario = document.getElementById("usuario");
    const esPaginaIndex = window.location.pathname.endsWith("index.html");

    const auth = sessionStorage.getItem("auth");
    const nombreGuardado = sessionStorage.getItem("nombre");

    if (esPaginaIndex && auth !== "true") {
        window.location.href = "login.html";
        return;
    }

    if (spanUsuario && nombreGuardado) {
        spanUsuario.textContent = nombreGuardado;
    }
}

function editor() {
    const parrafo = document.getElementById("miparrafo");
    const textarea = document.getElementById("editor");

    // Evita errores si estos elementos no están en la página actual
    if (!parrafo || !textarea) return;

    const textoOriginal = parrafo.textContent.trim();
    let cargado = false;

    textarea.addEventListener("focus", () => {
        if (!cargado && textarea.value === "") {
            textarea.value = parrafo.textContent.trim();
            cargado = true;
        }
    });

    textarea.addEventListener("input", () => {
        const nuevoTexto = textarea.value;
        parrafo.textContent = nuevoTexto;

        if (nuevoTexto.trim() !== textoOriginal && nuevoTexto.length > 0) {
            parrafo.classList.add("text-orange-400", "drop-shadow-[0_0_10px_rgba(251,146,60,0.55)]");
        } else {
            parrafo.classList.remove("text-orange-400", "drop-shadow-[0_0_10px_rgba(251,146,60,0.55)]");
        }
    });
}

// Ejecutar funciones según los elementos presentes en la página
saludo();
editor();